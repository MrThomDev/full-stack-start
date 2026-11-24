import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { useConnectionStore } from "../../stores/connectionStore.ts";
import { ConnectionIndicator } from "./ConnectionIndicator.tsx";

const initialState = useConnectionStore.getState();

afterEach(() => {
  cleanup();
  useConnectionStore.setState(initialState, true);
});

describe("ConnectionIndicator", () => {
  it("shows the connected state and socket id", () => {
    useConnectionStore.setState({ status: "connected", socketId: "abc123" });
    render(<ConnectionIndicator />);

    expect(screen.getByRole("status").dataset.status).toBe("connected");
    expect(screen.getByText("Connected")).toBeDefined();
    expect(screen.getByText("abc123")).toBeDefined();
  });

  it("shows disconnected without a socket id", () => {
    useConnectionStore.setState({ status: "disconnected", socketId: null });
    render(<ConnectionIndicator />);

    expect(screen.getByText("Disconnected")).toBeDefined();
    expect(screen.queryByTitle("Socket id")).toBeNull();
  });

  it("updates when the store changes", () => {
    useConnectionStore.setState({ status: "connected", socketId: "abc123" });
    render(<ConnectionIndicator />);

    act(() => {
      useConnectionStore.setState({ status: "disconnected", socketId: null });
    });

    expect(screen.getByText("Disconnected")).toBeDefined();
    expect(screen.queryByText("abc123")).toBeNull();
  });
});
