// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract YeldorVault {
    address public owner;
    address public agentExecutor;
    
    struct Route {
        string poolName;
        uint256 allocationPercentage;
        uint256 timestamp;
    }
    
    mapping(address => uint256) public balances;
    uint256 public totalValueLocked;
    Route[] public currentRoutes;
    
    event Deposited(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);
    event RouteExecuted(string poolName, uint256 allocationPercentage, uint256 timestamp);
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }
    
    modifier onlyAgent() {
        require(msg.sender == agentExecutor || msg.sender == owner, "Not authorized agent");
        _;
    }
    
    constructor(address _agentExecutor) {
        owner = msg.sender;
        agentExecutor = _agentExecutor;
    }
    
    function setAgentExecutor(address _agentExecutor) external onlyOwner {
        agentExecutor = _agentExecutor;
    }
    
    function deposit() external payable {
        require(msg.value > 0, "Must deposit positive amount");
        balances[msg.sender] += msg.value;
        totalValueLocked += msg.value;
        emit Deposited(msg.sender, msg.value);
    }
    
    function withdraw(uint256 amount) external {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        balances[msg.sender] -= amount;
        totalValueLocked -= amount;
        payable(msg.sender).transfer(amount);
        emit Withdrawn(msg.sender, amount);
    }
    
    function executeRouting(string[] calldata poolNames, uint256[] calldata percentages) external onlyAgent {
        require(poolNames.length == percentages.length, "Length mismatch");
        uint256 totalPercent = 0;
        
        // Clear previous routes
        delete currentRoutes;
        
        for (uint256 i = 0; i < poolNames.length; i++) {
            totalPercent += percentages[i];
            currentRoutes.push(Route({
                poolName: poolNames[i],
                allocationPercentage: percentages[i],
                timestamp: block.timestamp
            }));
            emit RouteExecuted(poolNames[i], percentages[i], block.timestamp);
        }
        
        require(totalPercent <= 100, "Total allocation exceeds 100%");
    }
    
    function getCurrentRoutes() external view returns (Route[] memory) {
        return currentRoutes;
    }
    
    // Receive fallback
    receive() external payable {
        balances[msg.sender] += msg.value;
        totalValueLocked += msg.value;
        emit Deposited(msg.sender, msg.value);
    }
}
