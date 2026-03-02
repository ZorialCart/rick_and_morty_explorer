
import { ConfigProvider, theme } from 'antd';
import { GlobalLoader } from '../core/loader/GlobalLoader'
import { LoadingProvider } from '../core/loader/LoadingContext'
import { CharacterPage } from '../features/character/pages/CharacterPage'
import "../App.css";

function App() {


  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm, 
        token: {
          colorPrimary: "#00ff9f",      
          colorLink: "#32cd32",        
          colorText: "#ffffff",     
          fontSize: 16,
          borderRadius: 8,
          colorBgLayout: "#0b0b0b",     
          colorBgContainer: "#020617",   // Tarjetas y contenedores
          colorBorder: "#222222",      
          controlItemBgActive: "#00ff9f" // Hover activo en botones/inputs
        },


      }}
    >
      <LoadingProvider>
        <GlobalLoader></GlobalLoader>
        <CharacterPage></CharacterPage>
      </LoadingProvider>
    </ConfigProvider>
  );
};
export default App;