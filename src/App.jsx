// FILE: frontend/src/App.jsx
// PURPOSE: Root App component - Minimal for foundation phase

import { useDispatch, useSelector } from 'react-redux';
import { testBackendConnection, resetConnectionStatus } from './store/apiSlice';
import toast, { Toaster } from 'react-hot-toast';

function App() {
  // Get dispatch function to send actions to Redux
  const dispatch = useDispatch();
  
  // Get connection state from Redux store
  const { status, data, error, lastTested } = useSelector((state) => state.api.connection);

  /**
   * Handle test button click
   * Dispatches the async thunk to test backend connection
   */
  const handleTestConnection = async () => {
    console.log(' Test button clicked - calling backend...');
    
    try {
      const resultAction = await dispatch(testBackendConnection());
      
      if (testBackendConnection.fulfilled.match(resultAction)) {
        // Success - show toast and log to console
        console.log(' Backend response:', resultAction.payload);
        toast.success('Backend connected successfully! Check console for details.');
      } else {
        // Failure - show error toast
        console.error(' Connection failed:', resultAction.payload);
        toast.error(resultAction.payload || 'Failed to connect to backend');
      }
    } catch (err) {
      console.error(' Unexpected error:', err);
      toast.error('An unexpected error occurred');
    }
  };

  /**
   * Reset connection status (clear the state)
   */
  const handleResetStatus = () => {
    dispatch(resetConnectionStatus());
    toast('Connection status reset', { icon: '🔄' });
    console.log(' Connection status reset');
  };

  return (
    <>
      {/* Toast notifications container */}
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
      
      {/* Main container - full viewport with flex centering */}
      <div className="min-h-screen bg-gradient-to-br from-luxury-50 to-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          {/* Luxury Logo placeholder */}
          <div className="mb-6">
            <div className="w-16 h-16 bg-gold-500 rounded-full mx-auto flex items-center justify-center">
              <span className="text-2xl font-serif text-white">L</span>
            </div>
          </div>
          
          {/* Main heading with Tailwind styling */}
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-luxury-700 mb-2">
            LuxeStay
          </h1>
          <p className="text-gray-500 mb-8">Foundation Phase</p>
          
          {/* Connection status display */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Connection Status:</p>
            <div className="flex items-center justify-center gap-2">
              <div className={`w-3 h-3 rounded-full ${
                status === 'succeeded' ? 'bg-green-500' :
                status === 'failed' ? 'bg-red-500' :
                status === 'loading' ? 'bg-yellow-500 animate-pulse' :
                'bg-gray-400'
              }`}></div>
              <span className="font-medium">
                {status === 'loading' && 'Testing connection...'}
                {status === 'succeeded' && 'Connected! ✅'}
                {status === 'failed' && 'Connection failed ❌'}
                {status === 'idle' && 'Not tested'}
              </span>
            </div>
            
            {/* Show response data if available */}
            {data && (
              <div className="mt-3 text-left text-xs bg-green-50 p-2 rounded">
                <p className="font-mono text-green-700">
                  Response: {data.message}
                </p>
                {lastTested && (
                  <p className="text-gray-500 mt-1">
                    Tested: {new Date(lastTested).toLocaleTimeString()}
                  </p>
                )}
              </div>
            )}
            
            {/* Show error if available */}
            {error && (
              <div className="mt-3 text-left text-xs bg-red-50 p-2 rounded">
                <p className="font-mono text-red-700">
                  Error: {error}
                </p>
              </div>
            )}
          </div>
          
          {/* Test button - touch-friendly (min-h-[44px]) */}
          <button
            onClick={handleTestConnection}
            disabled={status === 'loading'}
            className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 min-h-[44px]
              ${status === 'loading' 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-luxury-600 hover:bg-luxury-700 text-white active:scale-98'
              }`}
          >
            {status === 'loading' ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Testing...
              </span>
            ) : (
              'Test Backend Connection'
            )}
          </button>
          
          {/* Reset button - optional */}
          <button
            onClick={handleResetStatus}
            className="w-full mt-3 py-2 px-4 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors text-sm min-h-[44px]"
          >
            Reset Status
          </button>
          
          {/* Instructions */}
          <div className="mt-6 text-xs text-gray-400 border-t pt-4">
            <p>📤 Click the button to test backend connection</p>
            <p>📥 Check the browser console (F12) for detailed logs</p>
            <p className="mt-1">🖥️ Make sure backend is running on port 5000</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;