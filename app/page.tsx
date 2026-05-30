export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <h1 className="text-6xl font-bold mb-4">
          Abrar Ali
        </h1>

        <h2 className="text-2xl text-gray-300 mb-6">
          AI/ML Engineer | AI Applications Developer
        </h2>

        <p className="max-w-3xl text-lg text-gray-400">
          Building intelligent solutions using Machine Learning,
          Deep Learning, Computer Vision, and Mobile Technologies.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="#projects"
            className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-300"
          >
            View Projects
          </a>

          <a
            href="https://www.linkedin.com/in/abrar-ali-90a571271"
            target="_blank"
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-8">
          About Me
        </h2>

        <p className="text-gray-400 leading-8 text-lg">
          AI/ML Engineer and Computer Science student with hands-on experience
          developing intelligent applications using Machine Learning,
          Deep Learning, Computer Vision, and Android Development.
          I have designed and implemented AI-based solutions including
          a Plant Disease Detection System, Gender Detection System,
          and Finance Management Applications.
        </p>
      </section>

      {/* SKILLS SECTION */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-8">
          Skills
        </h2>

        <div className="flex flex-wrap gap-4">
          {[
            "Python",
            "TensorFlow",
            "Machine Learning",
            "Deep Learning",
            "OpenCV",
            "Android Studio",
            "Java",
            "Git",
            "GitHub",
          ].map((skill) => (
            <div
              key={skill}
              className="border border-gray-700 px-5 py-3 rounded-lg text-gray-300"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="max-w-5xl mx-auto px-6 py-20"
      >
        <h2 className="text-4xl font-bold mb-10">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Project 1 */}
          <div className="border border-gray-800 rounded-2xl p-6 bg-gray-900">
            <h3 className="text-2xl font-semibold mb-4">
              Plant Disease Detection System
            </h3>

            <p className="text-gray-400 mb-4">
              Deep learning-based system for detecting plant diseases
              using image classification and computer vision.
            </p>

            <div className="flex flex-wrap gap-2">
              <span className="bg-gray-800 px-3 py-1 rounded">
                Python
              </span>

              <span className="bg-gray-800 px-3 py-1 rounded">
                TensorFlow
              </span>

              <span className="bg-gray-800 px-3 py-1 rounded">
                OpenCV
              </span>
            </div>
          </div>

          {/* Project 2 */}
          <div className="border border-gray-800 rounded-2xl p-6 bg-gray-900">
            <h3 className="text-2xl font-semibold mb-4">
              Gender Detection System
            </h3>

            <p className="text-gray-400 mb-4">
              AI-powered gender detection application using machine learning
              and real-time computer vision techniques.
            </p>

            <div className="flex flex-wrap gap-2">
              <span className="bg-gray-800 px-3 py-1 rounded">
                Machine Learning
              </span>

              <span className="bg-gray-800 px-3 py-1 rounded">
                OpenCV
              </span>

              <span className="bg-gray-800 px-3 py-1 rounded">
                Python
              </span>
            </div>
          </div>
          {/* Project 3 */}
<div className="border border-gray-800 rounded-2xl p-6 bg-gray-900">
  <h3 className="text-2xl font-semibold mb-4">
    Finance Management App
  </h3>

  <p className="text-gray-400 mb-4">
    Android application for managing income, expenses, and personal finance records.
  </p>

  <div className="flex flex-wrap gap-2">
    <span className="bg-gray-800 px-3 py-1 rounded">
      Android Studio
    </span>

    <span className="bg-gray-800 px-3 py-1 rounded">
      Java
    </span>

    <span className="bg-gray-800 px-3 py-1 rounded">
      Mobile App
    </span>
  </div>
</div>

        </div>
      </section>

      {/* RESUME SECTION */}
<section className="max-w-5xl mx-auto px-6 py-20 text-center">
  <h2 className="text-4xl font-bold mb-6">
    Resume
  </h2>

  <p className="text-gray-400 mb-8">
    Download my latest resume to learn more about my education,
    skills, and professional experience.
  </p>

  <a
    href="/Abrar_Ali_CV.pdf"
download
    className="bg-white text-black px-6 py-3 rounded-lg font-semibold"
  >
    Download Resume
  </a>
</section>

{/* CONTACT SECTION */}
<section className="max-w-5xl mx-auto px-6 py-20">
  <h2 className="text-4xl font-bold mb-8">
    Contact
  </h2>

  <div className="space-y-4 text-lg text-gray-300">

    <p>
      📧 Email: hamdanalmas202@gmail.com
    </p>

    <p>
      💼 LinkedIn:
      <a
        href="https://www.linkedin.com/in/abrar-ali-90a571271"
        target="_blank"
        className="text-blue-400 ml-2"
      >
        View Profile
      </a>
    </p>

    <p>
      💻 GitHub: https://github.com/abrarbasra
    </p>

  </div>
</section>

    </main>
  );
}