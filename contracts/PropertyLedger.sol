// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract PropertyLedger {

    struct Transfer {
        uint256 propertyId;
        string sellerId;
        string buyerId;
        string txHash;
        uint256 timestamp;
    }

    Transfer[] public transfers;

    event PropertyTransferred(
        uint256 propertyId,
        string sellerId,
        string buyerId,
        string txHash,
        uint256 timestamp
    );

    function recordTransfer(
        uint256 _propertyId,
        string memory _sellerId,
        string memory _buyerId,
        string memory _txHash
    ) public {
        transfers.push(Transfer(
            _propertyId,
            _sellerId,
            _buyerId,
            _txHash,
            block.timestamp
        ));

        emit PropertyTransferred(
            _propertyId,
            _sellerId,
            _buyerId,
            _txHash,
            block.timestamp
        );
    }

    function getTransfersCount() public view returns (uint256) {
        return transfers.length;
    }
}
