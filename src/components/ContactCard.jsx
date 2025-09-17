import { useState } from "react";
import Input from "./Input";
import Toast from "./Toast";
import useInput from "../hooks/useInput";
import { isNotEmpty, isEmail } from "../utils/validation";
import "../styles/contact.css";

export default function ContactCard() {
  const [toastMessage, setToastMessage] = useState(null);
  const [formState, setFormState] = useState({
    queryType: "",
    consent: false,
    error: "",
    consentError: "",
  });

  const {
    value: messageValue,
    handleInputBlur: handleMessageBlur,
    handleInputChange: handleMessageChange,
    hasError: messageHasError,
    reset: messageReset,
  } = useInput("", (v) => isNotEmpty(v));

  const inputs = [
    {
      ...useInput("", (v) => isNotEmpty(v)),
      label: "First Name *",
      id: "first-name",
    },
    {
      ...useInput("", (v) => isNotEmpty(v)),
      label: "Last Name *",
      id: "last-name",
    },
    {
      ...useInput("", (v) => isEmail(v) && isNotEmpty(v)),
      label: "Email *",
      id: "email",
      type: "email",
    },
  ];
  function handleFormState(i, e) {
    setFormState((prev) => ({
      ...prev,
      [i]: e,
    }));
  }
  function handleSubmit(event) {
    event.preventDefault();

    inputs?.forEach((input) => input.handleInputBlur());
    // Handle form submission logic here
    const hasErrors =
      inputs.some((input) => input.hasError || !input.value) ||
      !messageValue ||
      !formState.queryType ||
      !formState.consent;

    if (hasErrors) {
      if (!formState.queryType)
        setFormState((prev) => ({ ...prev, error: "Select query type" }));
      if (!formState.consent)
        setFormState((prev) => ({ ...prev, consentError: "Consent required" }));
      return;
    }
    setToastMessage({
      title: "☑️ Message sent!",
      body: "Thanks for completing the form. We'll be in touch soon.",
    });
    setFormState({
      queryType: "",
      consent: false,
      error: "",
      consentError: "",
    });
    messageReset();
    inputs?.forEach((input) => input.reset());
  }
  return (
    <div className="container">
      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}
      <form className="contact-card" onSubmit={handleSubmit}>
        <p className="contact-p">Contact Us</p>
        <div className="name-inputs">
          {inputs?.slice(0, 2).map((input) => (
            <Input
              key={input.id}
              label={input.label}
              id={input.id}
              type={input.type || "text"}
              value={input.value}
              onChange={input.handleInputChange}
              onBlur={input.handleInputBlur}
              hasError={input.hasError}
            />
          ))}
        </div>
        <Input
          {...inputs[2]}
          onChange={inputs[2].handleInputChange}
          onBlur={inputs[2].handleInputBlur}
        />

        <div className="query-type">
          <label className="query-label">Query Type *</label>
          <div className="radio-group">
            <label className="radio-input">
              <input
                id="general-enquiry"
                type="radio"
                name="query-type"
                value="General Enquiry"
                className="query-radio"
                checked={formState.queryType === "General Enquiry"}
                onChange={(e) => handleFormState("queryType", e.target.value)}
              />
              General Enquiry
            </label>
            <label className="radio-input">
              <input
                id="support-request"
                type="radio"
                name="query-type"
                value="Support Request"
                className="query-radio"
                checked={formState.queryType === "Support Request"}
                onChange={(e) => handleFormState("queryType", e.target.value)}
              />
              Support Request
            </label>
          </div>
          {formState.error && (
            <p className="error-message">{formState.error}</p>
          )}
          <div className="textarea-container">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              cols="50"
              onBlur={handleMessageBlur}
              onChange={handleMessageChange}
              value={messageValue}
            />
            {messageHasError && (
              <p className="error-message">This field is required.</p>
            )}
          </div>
          <p>
            <input
              type="checkbox"
              name="consent"
              id="consent"
              className="consent-text"
              checked={formState.consent}
              onChange={(e) => handleFormState("consent", e.target.checked)}
            />
            <label htmlFor="consent">
              I consent to being contacted by the team *
            </label>
          </p>
          {formState.consentError && (
            <p className="error-consent">{formState.consentError}</p>
          )}
          <button type="submit" className="submit-btn">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
