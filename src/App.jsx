import { useNavigation } from './hooks/useNavigation'
import {
  AboutPage,
  ContactPage,
  GraphicDesignPage,
  HomePage,
  MobileAppDevelopmentPage,
  SeoMarketingPage,
  ServicesPage,
  VideoEditingPage,
  WebDesignDevelopmentPage,
  WorkPage,
} from './pages'

function App() {
  const { pathname } = useNavigation()

  if (pathname === '/about') {
    return <AboutPage />
  }

  if (pathname === '/services') {
    return <ServicesPage />
  }

  if (pathname === '/services/web-design-development') {
    return <WebDesignDevelopmentPage />
  }

  if (pathname === '/services/mobile-app-development') {
    return <MobileAppDevelopmentPage />
  }

  if (pathname === '/services/seo-marketing') {
    return <SeoMarketingPage />
  }

  if (pathname === '/services/graphic-design') {
    return <GraphicDesignPage />
  }

  if (pathname === '/services/video-editing') {
    return <VideoEditingPage />
  }

  if (pathname === '/work') {
    return <WorkPage />
  }

  if (pathname === '/contact') {
    return <ContactPage />
  }

  return <HomePage />
}

export default App
