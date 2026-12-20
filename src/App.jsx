import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import WeddingAudioPlayer from './components/WeddingAudioPlayer';
import ConfirmationPage from './pages/ConfirmationPage';
import InvitationPage from './pages/InvitationPage';

export default function App() {
  return (
    <BrowserRouter>
      <WeddingAudioPlayer />
      <Routes>
        <Route path="/" element={<InvitationPage />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
