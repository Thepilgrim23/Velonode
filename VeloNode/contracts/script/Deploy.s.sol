// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Script.sol";
import "../src/VeloNodeRef.sol";
import "../src/VeloNodePool.sol";

contract DeployScript is Script {
    function run() external {
        vm.startBroadcast();
        VeloNodeRef ref = new VeloNodeRef();
        VeloNodePool pool = new VeloNodePool(address(0x0000000000000000000000000000000000000001), address(ref));
        vm.stopBroadcast();
    }
}
