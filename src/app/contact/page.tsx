"use client";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import { useForm, SubmitHandler } from "react-hook-form";
import setData from "../../../public/utils/firebase/db/setData";
import addData from "../../../public/utils/firebase/db/addData";
import { useState } from "react";

type ContactFieldNames = {
  email: string;
  subject: string;
  userMsg: string;
};

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ContactFieldNames>();

  const [errorToastMsg, setErrorToastMsg] = useState("");
  const [successToastMsg, setSuccessToastMsg] = useState("");
  const [ableToSendFeedback, setAbleToSendFeedback] = useState(true);

  const onSubmit: SubmitHandler<ContactFieldNames> = (data) => {
    try {
      if (ableToSendFeedback) {
        addData("feedback", {
          ...data,
        });
        setSuccessToastMsg("Thanks for your feedback! :D");

        setAbleToSendFeedback(false);
        setTimeout(() => {
          setAbleToSendFeedback(true);
        }, 10000);
      } else {
        throw "Please wait for a bit before sending another feedback. :D";
      }
    } catch (error) {
      console.error(error);
      setSuccessToastMsg("");
      setErrorToastMsg("An error has occurred");
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen">
        <div className="hero bg-base-200 min-h-screen">
          <div className="hero-content">
            <div className="text-left">
              <div className="flex flex-col items-center w-4/5 mx-auto mb-6">
                <div className="w-full mb-8 text-left">
                  <h1 className="text-4xl font-bold mb-4 text-center">
                    Contact Me
                  </h1>
                  <p className="text-center">
                    For any comments, suggestions and concerns. Please use the
                    form below.
                  </p>
                </div>

                <div className="w-full">
                  <form onSubmit={handleSubmit(onSubmit)} className="w-full">
                    <label className="form-control w-full">
                      <div className="label">
                        <span className="label-text">Your email</span>
                      </div>
                      <input
                        type="text"
                        placeholder="Type here"
                        className="input input-bordered w-full"
                        {...register("email", {
                          required: true,
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: "Sorry, your email is not valid. :(",
                          },
                        })}
                      />
                      <div className="label flex justify-end">
                        {errors.email && (
                          <span className="label-text-alt text-red-600">
                            {errors.email.message
                              ? errors.email.message
                              : "Please provide your email. :("}
                          </span>
                        )}
                      </div>
                    </label>

                    <label className="form-control w-full">
                      <div className="label">
                        <span className="label-text">Subject</span>
                      </div>
                      <select
                        className="select select-bordered"
                        {...register("subject", { required: true })}
                      >
                        <option value="">Pick one</option>
                        <option value="Feedback">Feedback</option>
                        <option value="Suggestion">Suggestion</option>
                      </select>
                      <div className="label flex justify-end">
                        {errors.subject && (
                          <span className="label-text-alt text-red-600">
                            {errors.subject.message
                              ? errors.subject.message
                              : "Please give me a subject. :("}
                          </span>
                        )}
                      </div>
                    </label>
                    <label className="form-control w-full">
                      <div className="label">
                        <span className="label-text">Your message</span>
                      </div>
                      <textarea
                        className="textarea textarea-bordered h-24"
                        style={{ resize: "none" }}
                        placeholder="Type here"
                        {...register("userMsg", { required: true })}
                      ></textarea>
                      <div className="label flex justify-end">
                        {errors.userMsg && (
                          <span className="label-text-alt text-red-600">
                            {errors.userMsg.message
                              ? errors.userMsg.message
                              : "Please leave a message for me. :("}
                          </span>
                        )}
                      </div>
                    </label>

                    <div className="text-right">
                      <button className="btn btn-primary" type="submit">
                        Submit
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>

        {errorToastMsg && (
          <div className="toast">
            <div className="alert alert-error">
              <span>{errorToastMsg}</span>
            </div>
          </div>
        )}

        {successToastMsg && (
          <div className="toast">
            <div className="alert alert-success">
              <span>{successToastMsg}</span>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
