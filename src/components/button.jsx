export default function Button({ name }) {
    return (
        <button onClick={() => console.log("You bought " + name)}>
           Buy Now
        </button>
    );
}