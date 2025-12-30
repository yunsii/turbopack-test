import {
  Button
} from './button'

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>Current count: {count}</p>
      <Button onClick={() => setCount(count + 1)}>Increment</Button>
    </div>
  );
}
