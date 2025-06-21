import Calculator from './components/Calculator';
import Layout from './components/Layout';

export default function App() {
  return (
    <Layout>
      <div className="flex-1 flex items-center justify-center p-4">
        <Calculator />
      </div>
    </Layout>
  );
}
