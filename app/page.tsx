export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto px-6 py-16 sm:py-24">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold mb-4 text-gray-900 dark:text-white">
            Michael Hutchings
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Software Engineer at nCino & AuditUs AI
          </p>
        </section>

        {/* Links Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-6 text-gray-900 dark:text-white">
            Links
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href="https://utahsecuritycouncil.azurewebsites.net"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-lg hover:scale-[1.02] hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-200 cursor-pointer border border-gray-200 dark:border-gray-700"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                Utah Security Council
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                The website for the Utah Security Council, a nonprofit organization that provides security training, jobs, and resources to the community. I built a job board similar to indeed, but specific for local security jobs.
              </p>
            </a>
            <a
              href="https://auditusai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-lg hover:scale-[1.02] hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-200 cursor-pointer border border-gray-200 dark:border-gray-700"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                Auditus AI
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                I am the cofounder of Auditus AI, a company that automates SQF audits. Our product is AI native and uses the latest in AI technology to help SQF practicioners and QA managers automate audit preparation and higlights gaps in their compliance.
              </p>
            </a>
            <a
              href="https://www.scriptotranscription.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-lg hover:scale-[1.02] hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-200 cursor-pointer border border-gray-200 dark:border-gray-700"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                Scripto Transcription
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                I am the founder of Scripto Transcription, a company that transcribes audio and video files. This was invented before Zoom had their own transcription service. It solves the same paint point as Zoom&apos;s AI Companion.
              </p>
            </a>
            <a
              href="https://www.erdsolutions.net"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-lg hover:scale-[1.02] hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-200 cursor-pointer border border-gray-200 dark:border-gray-700"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                ERD Solutions
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                I was tired of building ERD&apos;s using lucid, so I built this quick tool to help me through together ERD&apos;s for my school and business projects. Feel free to use it!
              </p>
            </a>
          </div>
        </section>

        {/* Education Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-6 text-gray-900 dark:text-white">
            Education
          </h2>
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Master of Information Systems Management
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-1">
                Brigham Young University Marriott School of Business
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Dec 2021 - Jan 2026
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                BS, Information Systems Management
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-1">
                Brigham Young University
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Dec 2021 - Jan 2025
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Associate, General Studies
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-1">
                Carl Sandburg College
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Dec 2018 - Jan 2020
              </p>
            </div>
          </div>
        </section>

        {/* Work Experience Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-6 text-gray-900 dark:text-white">
            Work Experience
          </h2>
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Technical Cofounder
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Sep 2025 - Present
                </p>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-2 font-medium">
                AuditUs AI
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Co-founding AuditUs AI, a company that automates SQF audits. Our product is AI native and uses the latest in AI technology to help SQF practitioners and QA managers automate audit preparation and highlight gaps in their compliance.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Software Engineer Intern
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Apr 2025 - Present
                </p>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-2 font-medium">
                nCino, Inc.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Building mortgage solutions with Agentic AI.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Software Engineer Intern
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Oct 2024 - Mar 2025
                </p>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-2 font-medium">
                Care Weather
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Solving business problems with internal software solutions using React and Next.js.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Software Engineer Contract
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Aug 2024 - Sep 2024
                </p>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-2 font-medium">
                Pacific Coast Producers
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Engineered quality assurance infrastructure for hundreds of employees to streamline production. Infrastructure is built in Python and Microsoft SQL Server and installed through a PyQt app.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Business Advisory Intern
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  May 2024 - Jul 2024
                </p>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-2 font-medium">
                Squire
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Solved client problems with ERP systems.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

