import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Role } from '../types';
import { SoccerBallIcon } from '../components/icons';

export const LoginPage: React.FC = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [activeTab, setActiveTab] = useState<Role>(Role.COACH);
  const [credentials, setCredentials] = useState({ username: '', password: '', confirmPassword: '', parentCode: '', lastName: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    if (isLoginView) {
      const success = await login(credentials, activeTab);
      if (!success) {
        setError('Nieprawidłowe dane logowania. Spróbuj ponownie.');
      }
    } else {
      const { success, message } = await register(credentials, activeTab);
      if (!success) {
        setError(message);
      }
    }
    setLoading(false);
  };

  const toggleView = () => {
      setIsLoginView(!isLoginView);
      setError('');
      setCredentials({ username: '', password: '', confirmPassword: '', parentCode: '', lastName: '' });
  }

  const commonInputClasses = "w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8C00] transition-colors";
  const commonButtonClasses = "w-full py-3 font-bold text-white rounded-lg transition-transform transform hover:scale-105";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <div className="flex justify-center items-center gap-4">
                <SoccerBallIcon className="w-12 h-12 text-[#FF8C00]"/>
                <h1 className="text-4xl font-bold text-white tracking-wider">ORLIK PS GNIEZNO</h1>
            </div>
          <p className="text-gray-400 mt-2">Panel zarządzania drużyną</p>
        </div>

        <div className="bg-gray-800 rounded-xl shadow-2xl p-8">
          <div className="flex border-b border-gray-700 mb-6">
            <button
              onClick={() => setActiveTab(Role.COACH)}
              className={`flex-1 py-3 font-semibold text-lg transition-colors ${activeTab === Role.COACH ? 'text-[#FF8C00] border-b-2 border-[#FF8C00]' : 'text-gray-400'}`}>
              Trener
            </button>
            <button
              onClick={() => setActiveTab(Role.PARENT)}
              className={`flex-1 py-3 font-semibold text-lg transition-colors ${activeTab === Role.PARENT ? 'text-[#FF8C00] border-b-2 border-[#FF8C00]' : 'text-gray-400'}`}>
              Rodzic
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-xl font-bold text-center text-white mb-2">{isLoginView ? 'Logowanie' : 'Rejestracja'}</h2>
            
            {activeTab === Role.COACH ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Login</label>
                  <input type="text" name="username" value={credentials.username} onChange={handleInputChange} className={commonInputClasses} placeholder="admin" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Hasło</label>
                  <input type="password" name="password" value={credentials.password} onChange={handleInputChange} className={commonInputClasses} placeholder="••••••••" required />
                </div>
                {!isLoginView && (
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Potwierdź hasło</label>
                        <input type="password" name="confirmPassword" value={credentials.confirmPassword} onChange={handleInputChange} className={commonInputClasses} placeholder="••••••••" required />
                    </div>
                )}
              </>
            ) : (
              <>
                {!isLoginView && <p className="text-sm text-center text-gray-400">Aby się zarejestrować, użyj kodu dostępu i nazwiska zawodnika otrzymanego od trenera.</p>}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Kod dostępu</label>
                  <input type="text" name="parentCode" value={credentials.parentCode} onChange={handleInputChange} className={commonInputClasses} placeholder="Twój unikalny kod" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Nazwisko zawodnika</label>
                  <input type="text" name="lastName" value={credentials.lastName} onChange={handleInputChange} className={commonInputClasses} placeholder="np. Kowalski" required />
                </div>
              </>
            )}

            {error && <p className="text-red-400 text-sm text-center">{error}</p>}

            <button type="submit" disabled={loading} className={`${commonButtonClasses} bg-[#228B22] hover:bg-[#1A5F1A] disabled:bg-gray-500 disabled:cursor-not-allowed`}>
              {loading ? (isLoginView ? 'Logowanie...' : 'Rejestrowanie...') : (isLoginView ? 'Zaloguj się' : 'Zarejestruj się')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button onClick={toggleView} className="text-sm text-[#FF8C00] hover:underline">
              {isLoginView ? 'Nie masz konta? Zarejestruj się' : 'Masz już konto? Zaloguj się'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};