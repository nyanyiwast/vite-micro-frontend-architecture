import React, { Suspense } from 'react';

const Button = React.lazy(() => import('shared_ui_kit/Button'));

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center p-8 bg-white rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Host Application</h1>
        <p className="text-gray-600 mb-6">This button is loaded from shared-ui micro frontend!</p>
        <Suspense fallback={<div>Loading Button...</div>}>
          <Button className="bg-blue-900 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition-colors">
            Click Me
          </Button>
        </Suspense>
        <br />
        {/* <button onClick={methodDoesNotExist}>Break the world</button>; */}
      </div>
    </div>
  );
}

export default App;
