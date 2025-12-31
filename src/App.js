import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import { useLanguage } from "./context/LanguageContext";
import LanguageSelect from "./components/languageselect";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
import Stores from "./components/Stores";
import SecurityQuestions from "./components/SecurityQuestions";
import CropSuggestion from "./components/crop-suggestion";
import CropSuggestionByValues from "./components/cropsuggestionbyvalues";
import SuggestionResult from "./components/suggestion-result";
import CropSuggestionBySoil from "./components/cropsuggestionbysoil";
import CropUpload from "./components/crop-upload";
import FarmingResources from './components/farming-resources';
import GovtSchemes from './components/govt-schemes';
import DiseasesDiagnosis from './components/diseases-diagnosis';
import RiceDisease from './components/ricedisease';
import PearlMilletDisease from './components/pearlmilletdisease';
import FingerMilletDisease from './components/fingermilletdisease';
import MaizeDisease from './components/maizedisease';
import PulsesDisease from './components/pulsesdisease';
import CottonDisease from './components/cottondisease';
import OilSeedDisease from './components/oilseedsdisease';
import SugarCaneDisease from './components/sugarcanedisease';
import AppleDisease from './components/appledisease';
import BananaDisease from './components/bananadisease';
import GuavaDisease from './components/guavadisease';
import OrangeDisease from './components/orangedisease';
import PomogranateDisease from './components/pomagranate-disease';
import LemonDisease from './components/lemondisease';
import MangoDisease from './components/mangodisease';
import PotatoDisease from './components/potatodisease';
import TomatoDisease from './components/tomatodisease';
import WatermelonDisease from './components/watermelondisease';
import StrawberryDisease from './components/strawberrydisease';
import GrapesDisease from './components/grapesdisease';
import Profile from './components/profile';
import LearnFarming from './components/learn-farming';
import Result from './components/result';
import PredictionHistory from './components/prediction_history';

// Placeholder components for routes
const DiseasedDiagnosis = () => <div>Diseased and Diagnosis Page</div>;
const Weather = () => <div>Weather Page</div>;


function App() {
  const [loggedIn, setLoggedIn] = React.useState(false);
  const { language } = useLanguage();

  const onLogout = () => {
    setLoggedIn(false);
    window.location.href = "/languageselect";
  };

  return (
    <Router>
      {!language ? (
        // Only show language selection if language not chosen
        <Routes>
          <Route path="*" element={<LanguageSelect />} />
        </Routes>
      ) : (
        <Routes>
          <Route path="/" element={<Navigate to="/languageselect" />} />
          <Route path="/languageselect" element={<LanguageSelect />} />
          <Route path="/Login" element={<Login setLoggedIn={setLoggedIn} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/security-questions" element={<SecurityQuestions />} />
          <Route path="/home" element={loggedIn ? <Home onLogout={onLogout} /> : <Navigate to="/languageselect" />} />
          <Route path="/stores" element={loggedIn ? <Stores /> : <Navigate to="/languageselect" />} />
          <Route path="/crop-upload" element={loggedIn ? <CropUpload onLogout={onLogout} /> : <Navigate to="/languageselect" />} />
          <Route path="/crop-suggestion" element={loggedIn ? <CropSuggestion /> : <Navigate to="/languageselect" />} />
          <Route path="/crop-suggestion-by-values" element={loggedIn ? <CropSuggestionByValues /> : <Navigate to="/languageselect" />} />
          <Route path="/crop-suggestion-by-soil" element={loggedIn ? <CropSuggestionBySoil /> : <Navigate to="/languageselect" />} />
          <Route path="/farming-resources" element={loggedIn ? <FarmingResources /> : <Navigate to="/languageselect" />} />
          <Route path="/govt-schemes" element={loggedIn ? <GovtSchemes /> : <Navigate to="/languageselect" />} />
          <Route path="/diseases-diagnosis" element={loggedIn ? <DiseasesDiagnosis /> : <Navigate to="/languageselect" />} />
          <Route path="/learn-farming" element={loggedIn ? <LearnFarming /> : <Navigate to="/languageselect" />} />
          <Route path="/diseased-diagnosis" element={loggedIn ? <DiseasedDiagnosis /> : <Navigate to="/languageselect" />} />
          <Route path="/weather" element={loggedIn ? <Weather /> : <Navigate to="/languageselect" />} />
          <Route path="/prediction-history" element={loggedIn ? <PredictionHistory /> : <Navigate to="/languageselect" />} />
          <Route path="/profile" element={loggedIn ? <Profile /> : <Navigate to="/languageselect" />} />
            {/* Allow suggestion-result page to be reachable even when not signed-in so
              both suggestion forms can navigate to it after submit. */}
            <Route path="/suggestion-result" element={<SuggestionResult />} />
          <Route path="/ricedisease" element={loggedIn ? <RiceDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/pearlmilletdisease" element={loggedIn ? <PearlMilletDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/fingermilletdisease" element={loggedIn ? <FingerMilletDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/maizedisease" element={loggedIn ? <MaizeDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/pulsesdisease" element={loggedIn ? <PulsesDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/cottondisease" element={loggedIn ? <CottonDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/oilseedsdisease" element={loggedIn ? <OilSeedDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/sugarcanedisease" element={loggedIn ? <SugarCaneDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/appledisease" element={loggedIn ? <AppleDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/bananadisease" element={loggedIn ? <BananaDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/guavadisease" element={loggedIn ? <GuavaDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/orangedisease" element={loggedIn ? <OrangeDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/pomagranate-disease" element={loggedIn ? <PomogranateDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/lemondisease" element={loggedIn ? <LemonDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/mangodisease" element={loggedIn ? <MangoDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/potatodisease" element={loggedIn ? <PotatoDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/tomatodisease" element={loggedIn ? <TomatoDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/watermelondisease" element={loggedIn ? <WatermelonDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/strawberrydisease" element={loggedIn ? <StrawberryDisease /> : <Navigate to="/languageselect" />} />
          <Route path="/grapesdisease" element={loggedIn ? <GrapesDisease /> : <Navigate to="/languageselect" />} />
          {/* Make result page accessible for testing; guarded in production flow */}
          <Route path="/result" element={<Result />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;
