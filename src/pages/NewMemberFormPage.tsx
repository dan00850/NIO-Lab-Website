import CommonHeader from "../components/CommonHeader"
import CommonFooter from "../components/CommonFooter"

export default function NewMemberFormPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <CommonHeader activePage="new-member" />

      <section className="bg-blue-800 py-14 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold">
            New Member Information
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
            Submit your information for inclusion on the NIO-Lab website. If nothing show up use this link: <a href="https://docs.google.com/forms/d/e/1FAIpQLSdIqkdfrNf093QmOvVaS0S7m0dzXI1w5VpUx3yRgmaamoBa3Q/viewform?embedded=true" className="text-blue-200 underline">Google Form</a>
          </p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-lg bg-white shadow">
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSdIqkdfrNf093QmOvVaS0S7m0dzXI1w5VpUx3yRgmaamoBa3Q/viewform?embedded=true"
            title="NIO-Lab new member form"
            className="h-[1200px] w-full border-0"
          >
            Loading form...
          </iframe>
        </div>
      </main>

      <CommonFooter />
    </div>
  )
}