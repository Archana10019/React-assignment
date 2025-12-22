import Component2 from "./component2";

function Component1() {
    const a="welcome to Component 1";
    const b="this is component 2";
    const c="this is component 3";
    const d="this is component 4";
    const e="this is component 5";
    const f="this is component 6";
    return(
        <div>
            <h2>Component 1</h2>
            <Component2 a={a} b={b} c={c} d={d} e={e} f={f}/>
        </div>
    );
}

export default Component1;