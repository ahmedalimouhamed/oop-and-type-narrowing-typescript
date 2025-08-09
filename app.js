"use strict";
class Graph {
    constructor(directed = false) {
        this.directed = directed;
        this.adjacencyList = new Map();
    }
    addVertex(vertex) {
        if (!this.adjacencyList.has(vertex)) {
            this.adjacencyList.set(vertex, []);
        }
    }
    addEdge(from, to, weight) {
        var _a, _b;
        this.addVertex(from);
        this.addVertex(to);
        (_a = this.adjacencyList.get(from)) === null || _a === void 0 ? void 0 : _a.push({ to, weight });
        if (!this.directed) {
            (_b = this.adjacencyList.get(to)) === null || _b === void 0 ? void 0 : _b.push({ to: from, weight });
        }
    }
    dfs(start, callback) {
        const visited = new Set();
        const result = [];
        const dfsHelpper = (vertex) => {
            if (!visited.has(vertex)) {
                visited.add(vertex);
                result.push(vertex);
                callback === null || callback === void 0 ? void 0 : callback(vertex);
                const neighbors = this.adjacencyList.get(vertex) || [];
                for (const neighbor of neighbors) {
                    dfsHelpper(neighbor.to);
                }
            }
        };
        dfsHelpper(start);
        return result;
    }
    bfs(start, callback) {
        const visited = new Set();
        const queue = [start];
        const result = [];
        visited.add(start);
        while (queue.length > 0) {
            const current = queue.shift();
            result.push(current);
            callback === null || callback === void 0 ? void 0 : callback(current);
            const neighbors = this.adjacencyList.get(current) || [];
            for (const neighbor of neighbors) {
                if (!visited.has(neighbor.to)) {
                    visited.add(neighbor.to);
                    queue.push(neighbor.to);
                }
            }
        }
        return result;
    }
    shortestPath(start, end) {
        const distances = {};
        const previous = {};
        const priorityQueue = new PriorityQueue();
        for (const vertex of this.adjacencyList.keys()) {
            distances[vertex] = vertex === start ? 0 : Infinity;
            previous[vertex] = null;
            priorityQueue.enqueue(vertex, distances[vertex]);
        }
        while (!priorityQueue.isEmpty) {
            const current = priorityQueue.dequeue();
            if (current === end) {
                break;
            }
            const neighbors = this.adjacencyList.get(current) || [];
            for (const neighbor of neighbors) {
                const distance = distances[current] + (neighbor.weight || 1);
                if (distance < distances[neighbor.to]) {
                    distances[neighbor.to] = distance;
                    previous[neighbor.to] = current;
                    priorityQueue.enqueue(neighbor.to, distance);
                }
            }
        }
        const path = [];
        let current = end;
        while (current) {
            path.unshift(current);
            current = previous[current];
        }
        return {
            path: path[0] === start ? path : [],
            distance: distances[end]
        };
    }
}
class PriorityQueue {
    constructor() {
        this.elements = [];
    }
    enqueue(item, priority) {
        this.elements.push({ item, priority });
        this.elements.sort((a, b) => a.priority - b.priority);
    }
    dequeue() {
        var _a;
        return (_a = this.elements.shift()) === null || _a === void 0 ? void 0 : _a.item;
    }
    get isEmpty() {
        return this.elements.length === 0;
    }
}
const cityGraph = new Graph();
cityGraph.addEdge("New York", "Los Angeles", 3400);
cityGraph.addEdge("New York", "Chicago", 750);
cityGraph.addEdge("Los Angeles", "Chicago", 2000);
cityGraph.addEdge("Los Angeles", "Houston", 1200);
cityGraph.addEdge("Chicago", "Houston", 1100);
cityGraph.addEdge("Chicago", "New York", 800);
console.log("DFS : ", cityGraph.dfs("New York"));
console.log("BFS : ", cityGraph.bfs("New York"));
console.log("Shortest Path New York to Los Angeles : ", cityGraph.shortestPath("New York", "Los Angeles"));
console.log("Shortest Path New York to Houston : ", cityGraph.shortestPath("New York", "Houston"));
console.log("Shortest Path New York to Chicago : ", cityGraph.shortestPath("New York", "Chicago"));
