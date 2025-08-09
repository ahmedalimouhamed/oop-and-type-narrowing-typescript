type GraphEdge = {to: string, weight?:number};
type GraphAdjacencyList = Map<string, GraphEdge[]>;

class Graph{
    private adjacencyList: GraphAdjacencyList = new Map();

    constructor(private directed: boolean = false){}

    addVertex(vertex: string): void{
        if(!this.adjacencyList.has(vertex)){
            this.adjacencyList.set(vertex, []);
        }
    }

    addEdge(from: string, to: string, weight?:number): void{
        this.addVertex(from);
        this.addVertex(to);

        this.adjacencyList.get(from)?.push({to, weight});

        if(!this.directed){
            this.adjacencyList.get(to)?.push({to:from, weight});
        }
    }

    dfs(start: string, callback?:(vertex: string) => void): string[]{
        const visited = new Set<string>();
        const result: string[] = [];

        const dfsHelpper = (vertex:string) => {
            if(!visited.has(vertex)){
                visited.add(vertex);
                result.push(vertex);
                callback?.(vertex);

                const neighbors = this.adjacencyList.get(vertex) || [];
                for(const neighbor of neighbors){
                    dfsHelpper(neighbor.to);
                }
            }
        }

        dfsHelpper(start);
        return result;
    }

    bfs(start: string, callback?:(vertex: string) => void): string[]{
        const visited = new Set<string>();
        const queue: string[] = [start];
        const result: string[] = [];

        visited.add(start);

        while(queue.length > 0){
            const current = queue.shift()!;
            result.push(current);
            callback?.(current);

            const neighbors = this.adjacencyList.get(current) || [];

            for(const neighbor of neighbors){
                if(!visited.has(neighbor.to)){
                    visited.add(neighbor.to);
                    queue.push(neighbor.to);
                }
            }
        }

        return result;
    }

    shortestPath(start: string, end: string): {path: string[], distance: number}{
        const distances: Record<string, number> = {};
        const previous: Record<string, string | null> = {};
        const priorityQueue = new PriorityQueue<string>();

        for(const vertex of this.adjacencyList.keys()){
            distances[vertex] = vertex === start ? 0 : Infinity;
            previous[vertex] = null;
            priorityQueue.enqueue(vertex, distances[vertex]);
        }

        while(!priorityQueue.isEmpty){
            const current = priorityQueue.dequeue()!;

            if(current === end){
                break;
            }

            const neighbors = this.adjacencyList.get(current) || [];
            for(const neighbor of neighbors){
                const distance = distances[current] + (neighbor.weight || 1);
                if(distance < distances[neighbor.to]){
                    distances[neighbor.to] = distance;
                    previous[neighbor.to] = current;
                    priorityQueue.enqueue(neighbor.to, distance);
                }
            }
        }

        const path: string[] = [];
        let current = end;
        while(current){
            path.unshift(current);
            current = previous[current]!;
        }

        return {
            path: path[0] === start ? path : [], 
            distance: distances[end]
        };
    }
}

class PriorityQueue<T>{
    private elements: {item: T, priority: number}[] = [];

    enqueue(item: T, priority: number): void{
        this.elements.push({item, priority});
        this.elements.sort((a, b) => a.priority - b.priority);
    }

    dequeue(): T | undefined{
        return this.elements.shift()?.item;
    }

    get isEmpty(): boolean{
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

