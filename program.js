var canCompleteCircuit = function(gas, cost){
    var totalGas =0;
    var totalCost =0;
    var start = 0;
    var tank =0;
    for(var i=0; i<gas.length;++i){
        totalGas+= gas[i];
        totalCost+= cost[i];
    }
    if(totalCost > totalGas ) return -1;

    for(var j =0; j<gas.length ;++j){
        var diff = gas[j] - cost[j];
        tank += diff;

        if(tank < 0){
            start = j+1;
            tank=0;
        }
    }
    if(start >= gas.length) return -1;
    return start;
};
