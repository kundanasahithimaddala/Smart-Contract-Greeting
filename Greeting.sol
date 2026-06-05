// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Greeting {
    string private greeting;

    constructor() {
        greeting = "Hello Blockchain World!";
    }

    function getGreeting() public view returns (string memory) {
        return greeting;
    }

    function setGreeting(string memory _newGreeting) public {
        greeting = _newGreeting;
    }
}