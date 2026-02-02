import {
  Button
} from './button'

import styles from './index.module.scss'

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className={styles.test}>
      <h1>Welcome to the Home Page</h1>
      <div className="container">

      <p className='font-bold'>Current count: {count}</p>
      </div>
      <Button onClick={() => setCount(count + 1)}>Increment</Button>
    </div>
  );
}

export async function getServerSideProps() {
  console.log("Fetching server-side props...");
  console.log("Instrumentation registered:", globalThis._instrumentation_registered);
  return {
    props: {},
  };
}