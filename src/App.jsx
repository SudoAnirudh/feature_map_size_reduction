import PoolingVisualizer from './components/PoolingVisualizer'
import './index.css'

function App() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center py-12 px-4">
      <div className="max-w-4xl text-center mb-12">
        <h1>Feature Map & Pooling</h1>
        <p className="text-xl text-slate-400 mt-4">
          Visualize how pooling layers reduce spatial dimensions and extract features
        </p>
      </div>

      <PoolingVisualizer />
    </div>
  )
}

export default App
