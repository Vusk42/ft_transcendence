import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

describe("App routing", () => {
	it("shows the 404 page on an unknown route", () => {
		render(
			<MemoryRouter initialEntries={["/route-inexistante"]}>
				<App />
			</MemoryRouter>
		);

		expect(screen.getByText(/404/)).toBeTruthy();
	});
});
