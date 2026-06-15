import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider } from '@/lib/AuthContext';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Collections from './pages/Collections';
import ApolloCollection from './pages/ApolloCollection';
import OlympusCollection from './pages/OlympusCollection';
import WatchDetail from './pages/WatchDetail';
import About from './pages/About';
import Ownership from './pages/Ownership';
import Stories from './pages/Stories';
import Contact from './pages/Contact';

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/collections/apollo" element={<ApolloCollection />} />
            <Route path="/collections/olympus" element={<OlympusCollection />} />
            <Route path="/product/:slug" element={<WatchDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/ownership" element={<Ownership />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App