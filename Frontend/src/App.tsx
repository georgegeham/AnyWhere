import { Provider } from "react-redux";
import RequireAuth from "./Components/RequireAuth";
import Dashboard from "./Dashboard";
import { store } from "./Store/store";
import "./i18n";

function App() {
  return (
    <>
      <Provider store={store}>
        <RequireAuth>
          <Dashboard />
        </RequireAuth>
      </Provider>
    </>
  );
}

export default App;
