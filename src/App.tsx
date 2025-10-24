import { ThemeProvider } from '@emotion/react'
import './App.css'
import { ModalProvider } from './context/ModalContext'
import { HomePage } from './pages/HomePage'
import { theme } from './theme'

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <ModalProvider>
        <HomePage/>
      </ModalProvider>
    </ThemeProvider>
  )
}

export default App
