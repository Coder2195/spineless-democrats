import Image from "next/image";
import Link from "next/link";
import type { FC } from "react";
import Title from "@/components/home/title";

const HomePage: FC = () => {
  return (
    <>
      <div id="title-section">
        <div className="restrict-width">
          <Title />
          <blockquote>
            "If the Republicans believe certain people shouldn't have human
            rights, and we believe they do, let's compromise in the middle and
            make them subhuman!"
          </blockquote>
        </div>
      </div>
      <div className="restrict-width">
        <div className="my-16 flex flex-col gap-4">
          <h2 className="text-center">
            Explore our <em className="sarcastic-highlight">strong</em> history
            of action.
          </h2>
          <section>
            <h3 className="strong-move">
              Stealing defeat from the jaws of victory!
            </h3>
            <p>
              To ensure a speedy defeat in the next round of midterms, we will
              be endorsing Chuck "Schumer" Scumer, "Hakeem" Hachoo Jefferies as
              leaders of both congressional chambers.
            </p>
          </section>

          <section className="flex gap-2 md:flex-row flex-col">
            <div className="flex-1">
              <h3 className="strong-move">We cave under zero pressure!</h3>
              <p>
                We put the I in DEI when it comes to giving everyone wins,
                including Republicans on deciding issues that matter to our
                voters!
              </p>
            </div>
            <div className="py-4 overflow-x-auto w-full flex gap-4 md:w-1/3">
              <Image
                src="/criticisms/democrats-cave.avif"
                width={500}
                height={250}
                alt="Democrats Cave"
                className="rounded-lg shadow-2xl shadow-primary h-auto w-full"
              />
            </div>
          </section>

          <section>
            <h3 className="strong-move">Israel!</h3>
            <p>Nathan-and-yahoo impressed.</p>
          </section>
        </div>

        <div className="my-16">
          <h2 className="text-center">Follow Along</h2>
          <div>
            <Link href="/news" className="button-primary">
              News
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;
