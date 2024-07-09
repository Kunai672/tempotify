import Navbar from "@/components/main/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen py-8 px-12">
        <div className="card card-compact bg-neutral text-neutral-content w-96 shadow-xl">
          <figure>
            <img
              src="/images/templates/white-flowers.jpg"
              alt="White flower background"
              className="object-cover aspect-square"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              White flowers
              <div className="badge badge-secondary">NEW</div>
            </h2>
            <p>Background of white flowers blooming.</p>
            <div className="card-actions justify-end">
              <div className="badge badge-outline">Flowers</div>
              <div className="badge badge-outline">White</div>
              <div className="badge badge-outline">Aesthetic</div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
