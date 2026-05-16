// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";

contract VeloNodeRef is Ownable {
    struct ReferralData {
        address referrer;
        uint8 tier;
        uint256 bonusBoost; // in wei (1e18)
    }

    mapping(address => ReferralData) public referrals;

    event ReferralRegistered(address indexed referee, address indexed referrer, uint8 tier, uint256 bonusBoost);

    function registerReferral(address referee, address referrer) external {
        require(referee != address(0) && referrer != address(0), "Invalid addresses");
        if (referrals[referee].referrer == address(0)) {
            uint8 tier = 1;
            uint256 boost = 0.02 ether; // 2% boost
            referrals[referee] = ReferralData({ referrer: referrer, tier: tier, bonusBoost: boost });
            emit ReferralRegistered(referee, referrer, tier, boost);
        }
    }

    function getReferralBoost(address account) external view returns (uint256) {
        ReferralData memory data = referrals[account];
        if (data.referrer == address(0)) return 0;
        return data.bonusBoost;
    }

    function setReferralBoost(address account, uint256 boost) external onlyOwner {
        referrals[account].bonusBoost = boost;
    }
}
