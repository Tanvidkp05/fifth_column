import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import "../../../assets/cssFiles/ContactForm.css";

const ContactForm = () => {

  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  };

  const validationSchema = Yup.object({
    firstName: Yup.string().required("First Name is required"),
    lastName: Yup.string().required("Last Name is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    message: Yup.string().required("Message is required"),
  });

  return (
    <section className="container my-5 ln-container-top">
      <div className="row form-box-1 align-items-stretch">

        <div className="col-lg-6 col-md-12 mb-3 d-flex padding-sm">
          <div className="w-100 h-100 d-flex flex-column">
            <h1 className="mb-3 form-heading bg-custom rounded-5 fw-bold">
              LET&apos;S WORK TOGETHER
            </h1>

            <div className="bg-custom rounded-5 form-container-2 fs-6 fw-medium flex-grow-1">
              <div className="mb-3">
                <h5>Office Address</h5>
                <p>
                  1st Floor, Sai Chambers, Above Bank of Baroda, Jetalpur road,
                  <br />
                  Vadodara - 390007 Gujarat, India
                </p>
              </div>

              <div className="mb-3 phone-box">
                <h5>Telephone</h5>
                <p>
                  <a href="tel:+91-9558757846">+91-9558757846</a> /{" "}
                  <a href="tel:+91-9879521063">+91-9879521063</a>
                </p>
              </div>

              <div className="mb-3 email-box">
                <h5>Mail</h5>
                <p>
                  For collaborations or project inquiries:{" "}
                  <a href="mailto:mail@fifthcolumn.in" className="fw-semibold">
                    mail@fifthcolumn.in
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6 col-md-12 mb-3 d-flex padding-sm">
          <div className="bg-custom rounded-5 w-100 form-container-3">

            <Formik
  initialValues={initialValues}
  validationSchema={validationSchema}
  validateOnChange={false}
  validateOnBlur={false}
  onSubmit={(values, { resetForm }) => {
    toast.success("Message sent successfully!", {
      style: { backgroundColor: "#198754", color: "#fff" },
    });

    resetForm();
  }}
  validate={(values) => {
    try {
      validationSchema.validateSync(values, { abortEarly: false });
      console.log(values);
      
      return {};
    } catch (err) {
      toast.error("Please fill all required fields correctly", {
        style: { backgroundColor: "#dc3545", color: "#fff" },
      });

      const errors = {};
      err.inner.forEach((e) => {
        errors[e.path] = e.message;
      });

      return errors;
    }
  }}
>


              {({ touched, errors, submitCount }) => {

                // if (submitCount > 0 && Object.keys(errors).length > 0) {
                //   toast.error("Please fill all required fields correctly", {
                //     toastId: "form-error",
                //     style: { backgroundColor: "#dc3545", color: "#fff" },
                //   });
                // }

                return (
                  <Form noValidate>

                    <div className="mb-4">
                      <Field
                        name="firstName"
                        type="text"
                        className={`form-control rounded-3 ${
                          touched.firstName && errors.firstName ? "is-invalid" : ""
                        }`}
                        placeholder="Type your first name"
                      />
                      <ErrorMessage name="firstName" component="div" className="invalid-feedback" />
                    </div>

                    <div className="mb-4">
                      <Field
                        name="lastName"
                        type="text"
                        className={`form-control rounded-3 ${
                          touched.lastName && errors.lastName ? "is-invalid" : ""
                        }`}
                        placeholder="Type your last name"
                      />
                      <ErrorMessage name="lastName" component="div" className="invalid-feedback" />
                    </div>

                    <div className="mb-4">
                      <Field
                        name="email"
                        type="email"
                        autoComplete="off"
                        className={`form-control rounded-3 ${
                          touched.email && errors.email ? "is-invalid" : ""
                        }`}
                        placeholder="Type your email address"
                      />
                      <ErrorMessage name="email" component="div" className="invalid-feedback" />
                    </div>

                    <div className="mb-4">
                      <Field
                        as="textarea"
                        name="message"
                        rows="4"
                        className={`form-control rounded-3 txt-area-height ${
                          touched.message && errors.message ? "is-invalid" : ""
                        }`}
                        placeholder="Type your message"
                      />
                      <ErrorMessage name="message" component="div" className="invalid-feedback" />
                    </div>

                    <button type="submit" className="btn w-100 background-theme">
                      SEND MESSAGE
                    </button>

                  </Form>
                );
              }}
            </Formik>

          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactForm;
