import { ConfigProvider, theme } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { CounterContainer } from './containers'
import './App.css'

function App() {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: theme.defaultAlgorithm,
      }}
    >
      <div className="App">
        <CounterContainer />
      </div>
    </ConfigProvider>
  )
}

export default App
