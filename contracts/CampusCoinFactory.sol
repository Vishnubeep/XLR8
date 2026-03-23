// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./CampusCoinToken.sol";

contract CampusCoinFactory {
    event TokenCreated(
        address indexed creator,
        address indexed tokenAddress,
        string name,
        string symbol,
        uint256 initialSupply
    );

    address[] public allTokens;

    function createToken(
        string memory tokenName,
        string memory tokenSymbol,
        uint256 initialSupply
    ) external returns (address tokenAddress) {
        CampusCoinToken token = new CampusCoinToken(
            tokenName,
            tokenSymbol,
            initialSupply,
            msg.sender
        );

        tokenAddress = address(token);
        allTokens.push(tokenAddress);

        emit TokenCreated(
            msg.sender,
            tokenAddress,
            tokenName,
            tokenSymbol,
            initialSupply
        );
    }

    function getAllTokens() external view returns (address[] memory) {
        return allTokens;
    }
}
