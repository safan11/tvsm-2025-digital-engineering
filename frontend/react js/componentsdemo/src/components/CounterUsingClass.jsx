import React, { Component } from "react";

class CounterUsingClass extends Component {
    constructor() {
        super();
        // state is an object stored inside "this"
        this.state = { count: 0 };
    }

    increment = () => {
        // setState updates the state and re-renders the component
        this.setState({ count: this.state.count + 1 });
    };

    render() {
        return (
            <div>
                <h2>Count: {this.state.count}</h2> {/* access state using this.state */}
                <button onClick={this.increment}>+1</button>
            </div>
        );
    }
}
