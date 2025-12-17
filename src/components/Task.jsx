import React, { useState } from "react";
import {
  useCounter,
  useToggle,
  useLocalStorage,
  useFetch,
  useInput,
  useDebounce,
  usePrevious,
  useHover,
  useTitle,
  useTimeout,
  useClipboard,
  useMediaQuery,
  useOnlineStatus,
  useGeolocation,
  useTheme,
} from "../hooks/useTask";

export default function Task() {
  const { count, increment, decrement, reset } = useCounter(0);

  const [isOpen, toggle] = useToggle(false);

  const [storedName, setStoredName] = useLocalStorage("name", "Guest");

  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/todos/1"
  );

  const search = useInput("");
  const debouncedSearch = useDebounce(search.value, 500);

  const prevCount = usePrevious(count);

  const [isHovered, hoverRef] = useHover();

  useTitle(`Count: ${count}`);

  const [msg, setMsg] = useState("");
  useTimeout(
    () => {
      if (isOpen) setMsg("Hello! (Triggered after 3 seconds)");
    },
    isOpen ? 3000 : null
  );

  const { copy, copied, error: copyError } = useClipboard();

  const isMobile = useMediaQuery("(max-width: 768px)");

  const isOnline = useOnlineStatus();

  const geo = useGeolocation({ enableHighAccuracy: true, timeout: 10000 });

  const { theme, toggleTheme } = useTheme();

  const box = {
    maxWidth: 900,
    margin: "20px auto",
    padding: 16,
    border: "1px solid #ddd",
    borderRadius: 12,
    fontFamily: "system-ui",
  };

  const card = {
    marginTop: 12,
    padding: 12,
    border: "1px solid #eee",
    borderRadius: 10,
  };

  return (
    <div style={box}>
      <h1>Day 13 – Custom Hooks</h1>

      <div style={card}>
        <h3>1) useCounter + 7) usePrevious</h3>
        <p>
          Count: <b>{count}</b> (Prev: {prevCount ?? "N/A"})
        </p>
        <button onClick={increment}>Increment</button>{" "}
        <button onClick={decrement}>Decrement</button>{" "}
        <button onClick={reset}>Reset</button>
      </div>

      <div style={card}>
        <h3>2) useToggle + 10) useTimeout</h3>
        <p>
          isOpen: <b>{isOpen ? "true" : "false"}</b>
        </p>
        <button onClick={toggle}>{isOpen ? "Close" : "Open"}</button>
        {msg && <p style={{ marginTop: 8 }}>{msg}</p>}
      </div>

      <div style={card}>
        <h3>3) useLocalStorage</h3>
        <p>
          Stored name: <b>{storedName}</b>
        </p>
        <input value={storedName} onChange={(e) => setStoredName(e.target.value)} />
      </div>

      <div style={card}>
        <h3>4) useFetch</h3>
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "crimson" }}>Error: {error}</p>}
        {data && (
          <pre style={{ background: "#fafafa", padding: 10, borderRadius: 8 }}>
            {JSON.stringify(data, null, 2)}
          </pre>
        )}
      </div>

      <div style={card}>
        <h3>5) useInput + 6) useDebounce</h3>
        <input
          value={search.value}
          onChange={search.onChange}
          placeholder="Type something..."
        />
        <p>Raw: {search.value}</p>
        <p>Debounced: {debouncedSearch}</p>
      </div>

      <div style={card}>
        <h3>8) useHover</h3>
        <div
          ref={hoverRef}
          style={{
            padding: 14,
            border: "1px dashed #aaa",
            borderRadius: 10,
          }}
        >
          Hover me → <b>{isHovered ? "Hovered ✅" : "Not hovered ❌"}</b>
        </div>
      </div>

      <div style={card}>
        <h3>11) useClipboard</h3>
        <button onClick={() => copy(`Count is ${count}`)}>Copy</button>
        {copied && <p>Copied ✅</p>}
        {copyError && <p style={{ color: "crimson" }}>Error: {copyError}</p>}
      </div>

      <div style={card}>
        <h3>12) useMediaQuery</h3>
        <p>
          isMobile: <b>{isMobile ? "true" : "false"}</b>
        </p>
      </div>

      <div style={card}>
        <h3>13) useOnlineStatus</h3>
        <p>
          Online: <b>{isOnline ? "Yes ✅" : "No ❌"}</b>
        </p>
      </div>

      <div style={card}>
        <h3>14) useGeolocation</h3>
        {geo.loading && <p>Getting location...</p>}
        {geo.error && <p style={{ color: "crimson" }}>Error: {geo.error}</p>}
        {!geo.loading && !geo.error && (
          <p>
            Lat: <b>{geo.latitude}</b> | Lng: <b>{geo.longitude}</b> | Acc:{" "}
            <b>{geo.accuracy}m</b>
          </p>
        )}
      </div>

      <div style={card}>
        <h3>15) useTheme</h3>
        <p>
          Theme: <b>{theme}</b>
        </p>
        <button onClick={toggleTheme}>Toggle Theme</button>
      </div>
    </div>
  );
}
