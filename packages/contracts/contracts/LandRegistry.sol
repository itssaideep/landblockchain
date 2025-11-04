// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.24;

contract LandRegistry {
    struct Land {
        address owner;
        string details;
    }

    mapping(uint256 => Land) private _lands;
    uint256 private _landIdCounter;

    event LandRegistered(uint256 indexed landId, address indexed owner, string details);
    event LandTransferred(uint256 indexed landId, address indexed from, address indexed to);

    function registerLand(string memory details) public returns (uint256) {
        _landIdCounter++;
        uint256 newLandId = _landIdCounter;
        _lands[newLandId] = Land(msg.sender, details);
        emit LandRegistered(newLandId, msg.sender, details);
        return newLandId;
    }

    function transferLand(uint256 landId, address to) public {
        require(_lands[landId].owner == msg.sender, "You are not the owner of this land.");
        require(to != address(0), "Invalid new owner address.");

        address from = _lands[landId].owner;
        _lands[landId].owner = to;

        emit LandTransferred(landId, from, to);
    }

    function getLandOwner(uint256 landId) public view returns (address) {
        return _lands[landId].owner;
    }

    function getLandDetails(uint256 landId) public view returns (string memory) {
        return _lands[landId].details;
    }
}
