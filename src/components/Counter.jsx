import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { decrement, increment, reset, five } from "../redux/counterReducer";
import { toggleTheme } from "../redux/themeReducer";

const Counter = () => {
  const count = useSelector((state) => state.counter.value);
  const theme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();
  const isDark = theme === "dark";

  const actionButton =
    "min-w-12 rounded-md px-4 py-2 text-lg font-semibold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2";

  return (
    <main
      className={`flex min-h-screen items-center justify-center px-4 transition-colors duration-300 ${
        isDark
          ? "bg-slate-950 text-slate-100"
          : "bg-slate-100 text-slate-950"
      }`}
    >
      <div
        className={`w-full max-w-md rounded-lg border p-8 text-center shadow-xl transition-colors duration-300 ${
          isDark
            ? "border-slate-800 bg-slate-900"
            : "border-slate-200 bg-white"
        }`}
      >
        <span
          className={`text-sm font-semibold uppercase tracking-widest ${
            isDark ? "text-cyan-300" : "text-cyan-700"
          }`}
        >
          Redux Counter
        </span>

        <h2 className="mt-5 text-7xl font-bold">{count}</h2>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <button
            type="button"
            className={`${actionButton} bg-rose-500 text-white hover:bg-rose-600 focus:ring-rose-400`}
            onClick={() => dispatch(decrement())}
          >
            -
          </button>

          <button
            type="button"
            className={`${actionButton} bg-emerald-500 text-white hover:bg-emerald-600 focus:ring-emerald-400`}
            onClick={() => dispatch(increment())}
          >
            +
          </button>

          <button
            type="button"
            className={`${actionButton} bg-slate-700 text-white hover:bg-slate-800 focus:ring-slate-500`}
            onClick={() => dispatch(reset())}
          >
            Reset
          </button>

          <button
            type="button"
            className={`${actionButton} bg-cyan-500 text-white hover:bg-cyan-600 focus:ring-cyan-400`}
            onClick={() => dispatch(five())}
          >
            +5
          </button>
        </div>

        <h3
          className={`mt-8 text-sm font-medium ${
            isDark ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Current Theme: <span className="capitalize">{theme}</span>
        </h3>

        <button
          type="button"
          className={`mt-4 w-full rounded-md border px-5 py-3 font-semibold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 ${
            isDark
              ? "border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700 focus:ring-offset-slate-900"
              : "border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100"
          }`}
          onClick={() => dispatch(toggleTheme())}
        >
          Toggle Theme
        </button>
      </div>
    </main>
  );
};

export default Counter;
