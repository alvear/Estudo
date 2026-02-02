import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [selectedSector, setSelectedSector] = useState(null);
  const [savedNews, setSavedNews] = useState([]);
  const [favoriteCategories, setFavoriteCategories] = useState([]);
  const [preferences, setPreferences] = useState({
    dailyBriefing: true,
    breakingAlerts: true,
    sectorNotifications: true
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load state from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('executiveBrief_user');
    const storedSector = localStorage.getItem('executiveBrief_sector');
    const storedSaved = localStorage.getItem('executiveBrief_saved');
    const storedFavorites = localStorage.getItem('executiveBrief_favorites');
    const storedPrefs = localStorage.getItem('executiveBrief_preferences');

    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    if (storedSector) {
      setSelectedSector(storedSector);
    }
    if (storedSaved) {
      setSavedNews(JSON.parse(storedSaved));
    }
    if (storedFavorites) {
      setFavoriteCategories(JSON.parse(storedFavorites));
    }
    if (storedPrefs) {
      setPreferences(JSON.parse(storedPrefs));
    }
  }, []);

  // Mock login function
  const login = (method) => {
    const mockUser = {
      name: 'Alvear',
      email: 'alvear@bancobv.com.br',
      avatar: null
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('executiveBrief_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setSelectedSector(null);
    setSavedNews([]);
    setFavoriteCategories([]);
    localStorage.removeItem('executiveBrief_user');
    localStorage.removeItem('executiveBrief_sector');
    localStorage.removeItem('executiveBrief_saved');
    localStorage.removeItem('executiveBrief_favorites');
  };

  const selectSector = (sectorId) => {
    setSelectedSector(sectorId);
    localStorage.setItem('executiveBrief_sector', sectorId);
  };

  const toggleSaveNews = (newsId) => {
    setSavedNews(prev => {
      const newSaved = prev.includes(newsId)
        ? prev.filter(id => id !== newsId)
        : [...prev, newsId];
      localStorage.setItem('executiveBrief_saved', JSON.stringify(newSaved));
      return newSaved;
    });
  };

  const isNewsSaved = (newsId) => savedNews.includes(newsId);

  const toggleFavoriteCategory = (categoryId) => {
    setFavoriteCategories(prev => {
      const newFavorites = prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId];
      localStorage.setItem('executiveBrief_favorites', JSON.stringify(newFavorites));
      return newFavorites;
    });
  };

  const isCategoryFavorite = (categoryId) => favoriteCategories.includes(categoryId);

  const updatePreferences = (newPrefs) => {
    setPreferences(newPrefs);
    localStorage.setItem('executiveBrief_preferences', JSON.stringify(newPrefs));
  };

  const value = {
    user,
    selectedSector,
    savedNews,
    favoriteCategories,
    preferences,
    isAuthenticated,
    login,
    logout,
    selectSector,
    toggleSaveNews,
    isNewsSaved,
    toggleFavoriteCategory,
    isCategoryFavorite,
    updatePreferences
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
