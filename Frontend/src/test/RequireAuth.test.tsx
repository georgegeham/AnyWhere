import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import RequireAuth from "../Components/RequireAuth";

import { rootReducer, type RootState } from "../Store/store";

function renderWithRealStore(preloadedState: Partial<RootState>) {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState,
  });

  return render(
    <Provider store={store}>
      <RequireAuth>
        <div>Protected</div>
      </RequireAuth>
    </Provider>
  );
}

test("shows login message when not logged in", () => {
  renderWithRealStore({
    auth: { isLoggedIn: false, loading: false, error: null },
  });
  expect(
    screen.getByText(/You must log in to view this page./)
  ).toBeInTheDocument();
  expect(screen.getByText(/Go to Login/)).toBeInTheDocument();
});

test("shows children after login", () => {
  renderWithRealStore({
    auth: { isLoggedIn: true, loading: false, error: null },
  });

  expect(screen.getByText("Protected")).toBeInTheDocument();
});
