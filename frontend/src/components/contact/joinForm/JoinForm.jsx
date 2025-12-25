import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";

const JoinForm = () => {

  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    message: "",
    resume: null,
  };

  const validationSchema = Yup.object({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    message: Yup.string().required("Please tell us about yourself"),
    resume: Yup.mixed()
      .required("Resume is required")
      .test(
        "fileType",
        "Only PDF files are allowed",
        (value) => value && value.type === "application/pdf"
      ),
  });

  return (
    <section className="container my-5 ln-container-top" id="join-section">
      <div className="row form-box-1 align-items-stretch">

        <div className="col-lg-6 col-md-12 mb-3 d-flex padding-sm">
          <div className="bg-custom rounded-5 w-100 form-container-3">

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              validateOnChange={false}
              validateOnBlur={false}
              onSubmit={(values, { resetForm }) => {
                console.log("Join Form Values:", values);

                toast.success("Application submitted successfully!", {
                  style: { backgroundColor: "#198754", color: "#fff" },
                });

                resetForm();
              }}
              validate={(values) => {
                try {
                  validationSchema.validateSync(values, { abortEarly: false });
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
              {({ touched, errors, setFieldValue }) => (
                <Form noValidate>

                  <div className="row">
                    <div className="col-md-6 mb-4">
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

                    <div className="col-md-6 mb-4">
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
                  </div>

                  <div className="mb-4">
                    <Field
                      name="email"
                      type="email"
                      autoComplete="off"
                      className={`form-control rounded-3 ${
                        touched.email && errors.email ? "is-invalid" : ""
                      }`}
                      placeholder="Type your Email Address"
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
                      placeholder="Tell us about you"
                    />
                    <ErrorMessage name="message" component="div" className="invalid-feedback" />
                  </div>

                  <div className="mb-4">
                    <input
                      type="file"
                      accept=".pdf"
                      className={`form-control rounded-3 ${
                        touched.resume && errors.resume ? "is-invalid" : ""
                      }`}
                      onChange={(e) => {
                        setFieldValue("resume", e.currentTarget.files[0]);
                      }}
                    />
                    <ErrorMessage name="resume" component="div" className="invalid-feedback" />
                  </div>

                  <button type="submit" className="btn w-100 background-theme">
                    SEND MESSAGE
                  </button>

                </Form>
              )}
            </Formik>

          </div>
        </div>

        {/* Right info column stays same */}
              <div className="col-lg-6 col-md-12 mb-3 d-flex padding-sm">
          <div className="w-100 h-100 d-flex flex-column">
            <h1 className="mb-3 form-heading bg-custom rounded-5 fw-bold">
              JOIN FIFTH COLUMN
            </h1>

            <div className="bg-custom rounded-5 form-container-2 fs-6 fw-medium text-muted flex-grow-1">
              <div className="mb-3">
                <p>
                  We're always looking for passionate and driven architects and
                  interior designers to join our creative team.
                </p>
              </div>

              <div className="mb-3">
                <p>
                  If you're enthusiastic about innovative design and eager to
                  work in a dynamic, collaborative environment, we'd love to
                  hear from you.
                </p>
              </div>

              <div className="mb-3 email-box">
                <p>
                  Send us your CV and portfolio at{" "}
                  <a
                    href="mailto:team.fifthcolumn@gmail.com"
                    className="fw-semibold"
                  >
                    team.fifthcolumn@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinForm;

