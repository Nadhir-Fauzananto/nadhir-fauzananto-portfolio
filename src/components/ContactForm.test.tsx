// @vitest-environment jsdom
import {afterEach, beforeEach, expect, test} from "vitest"
import {cleanup, render, screen} from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import i18n from "../i18n"
import ContactForm from "./ContactForm"

beforeEach(async () => {
    await i18n.changeLanguage("en")
})

afterEach(() => {
    cleanup()
})

test("shows errors and clears the name error when corrected", async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.click(screen.getByRole("button", {name: /send message/i}))

    expect(screen.getByText("Name is required.")).toBeTruthy()
    expect(screen.getByText("A valid email address is required.")).toBeTruthy()
    expect(screen.getByText("Message cannot be empty.")).toBeTruthy()

    await user.type(screen.getByLabelText("Name"), "John")

    expect (screen.queryByText("Name is required.")).toBeNull()
})

test("shows the portfolio disclaimer after valid input", async () => {
    const user = userEvent.setup()
    render(<ContactForm />)

    await user.type(screen.getByLabelText("Name"), "John")
    await user.type(screen.getByLabelText("Email"), "john@example.com")
    await user.type(screen.getByLabelText("Message"), "Hello! This is a test.")
    await user.click(screen.getByRole("button", {name: /send message/i}))

    expect(screen.getByRole("status").textContent).toContain(
        "This is only a portfolio project"
    )
})