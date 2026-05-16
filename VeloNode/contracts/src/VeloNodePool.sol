// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

interface IVeloNodeRef {
    function registerReferral(address referee, address referrer) external;
    function getReferralBoost(address account) external view returns (uint256);
}

contract VeloNodePool is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    IERC20 public immutable depositToken;
    IVeloNodeRef public referralContract;
    bool public paused;
    uint256 public totalDeposits;
    uint256 public rewardRate;
    uint256 public constant BASE_RATE = 12 ether;
    uint256 public constant REWARD_DENOMINATOR = 1 ether;

    struct DepositPosition {
        uint256 amount;
        uint256 rewardDebt;
        uint256 lastUpdated;
    }

    mapping(address => DepositPosition) public positions;

    event Deposit(address indexed user, uint256 amount, address indexed referrer);
    event Claim(address indexed user, uint256 amount);
    event Withdraw(address indexed user, uint256 amount);
    event Paused(address account);
    event Unpaused(address account);
    event ReferralContractUpdated(address indexed referralContract);

    modifier notPaused() {
        require(!paused, "Pool is paused");
        _;
    }

    constructor(address tokenAddress, address referralAddress) {
        require(tokenAddress != address(0), "Invalid token");
        depositToken = IERC20(tokenAddress);
        referralContract = IVeloNodeRef(referralAddress);
        rewardRate = BASE_RATE;
    }

    function updateReferralContract(address referralAddress) external onlyOwner {
        require(referralAddress != address(0), "Invalid address");
        referralContract = IVeloNodeRef(referralAddress);
        emit ReferralContractUpdated(referralAddress);
    }

    function pause() external onlyOwner {
        paused = true;
        emit Paused(msg.sender);
    }

    function unpause() external onlyOwner {
        paused = false;
        emit Unpaused(msg.sender);
    }

    function deposit(uint256 amount, address referrer) external nonReentrant notPaused {
        require(amount > 0, "Amount must be greater than zero");
        _syncRewards(msg.sender);

        depositToken.safeTransferFrom(msg.sender, address(this), amount);
        DepositPosition storage position = positions[msg.sender];
        position.amount += amount;
        position.lastUpdated = block.timestamp;
        totalDeposits += amount;

        if (referrer != address(0) && referrer != msg.sender) {
            referralContract.registerReferral(msg.sender, referrer);
        }

        emit Deposit(msg.sender, amount, referrer);
    }

    function claimRewards() external nonReentrant {
        _syncRewards(msg.sender);
        DepositPosition storage position = positions[msg.sender];
        uint256 claimable = position.rewardDebt;
        require(claimable > 0, "No rewards available");

        position.rewardDebt = 0;
        position.lastUpdated = block.timestamp;
        depositToken.safeTransfer(msg.sender, claimable);
        emit Claim(msg.sender, claimable);
    }

    function withdraw(uint256 amount) external nonReentrant notPaused {
        DepositPosition storage position = positions[msg.sender];
        require(amount > 0 && amount <= position.amount, "Invalid withdraw amount");
        _syncRewards(msg.sender);

        position.amount -= amount;
        totalDeposits -= amount;
        position.lastUpdated = block.timestamp;
        depositToken.safeTransfer(msg.sender, amount);

        emit Withdraw(msg.sender, amount);
    }

    function getPendingRewards(address account) public view returns (uint256) {
        DepositPosition memory position = positions[account];
        if (position.amount == 0) {
            return 0;
        }
        uint256 elapsed = block.timestamp - position.lastUpdated;
        uint256 boost = referralContract.getReferralBoost(account);
        uint256 rate = rewardRate + boost;
        uint256 reward = (position.amount * rate * elapsed) / (365 days * REWARD_DENOMINATOR);
        return reward;
    }

    function _syncRewards(address account) internal {
        DepositPosition storage position = positions[account];
        if (position.amount == 0) {
            position.lastUpdated = block.timestamp;
            return;
        }
        uint256 pending = getPendingRewards(account);
        if (pending > 0) {
            position.rewardDebt += pending;
        }
        position.lastUpdated = block.timestamp;
    }

    function emergencyWithdraw() external onlyOwner {
        uint256 balance = depositToken.balanceOf(address(this));
        depositToken.safeTransfer(owner(), balance);
    }
}
