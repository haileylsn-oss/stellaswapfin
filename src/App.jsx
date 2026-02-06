

import Eco from "./components/Eco/Eco";
import ConnectorApp from "./components/Connect/ConnectorApp";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Header from "./components/Navbar/Navbar";
import Progress from "./components/Progress/Progress";
import Telegram from "./components/telegram";

const App = () => {
  return (
    <>
      <Header/>
          <Hero />
          <Progress/>
          <Eco/>
          <ConnectorApp/>
          <Telegram/>
     
   <Footer/>
     

  
      
    </>
  );
};

export default App;
