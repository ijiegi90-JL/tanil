const home = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="w-6x1 flex items-center   ">
        <div className=" ml-15 font-extrabold tracking-[0.3em] text-10 ">
          TOM
        </div>

        <nav className=" flex  gap-6 text-sm ml-125 ">
          <a href="#about" className="hover:text-gray-300">
            About
          </a>
          <a href="#work" className="hover:text-gray-300">
            Work
          </a>
          <a href="#testimonials" className="hover:text-gray-300">
            Testimonials
          </a>
          <a href="#contact" className="hover:text-gray-300">
            Contact
          </a>
        </nav>

        <img src="/har.png" className="w-5 h-5 ml-13"></img>
        <button className="px-3  py-1 text-sm rounded-full bg-black text-white ml-4 hover:text-gray-600">
          Download CV
        </button>
      </header>
      <main className="ml-10 max-w-3xl px-6 mt-15 ">
        <h1 className="font-extrabold tracking-tight text-[40px]">
          Hi, I’m TOM 👋
        </h1>
        <div className="absolute  rounded-3xl  translate-x-140 translate-y-2">
          <img
            src="/Column.png"
            className=" h-80  object-cover rounded-2xl"
          ></img>
        </div>

        <p className=" text-sm w-125 leading-relaxed text-slate-600 ">
          I specialize in full stack development, particularly with React.js and
          Node.js. My main goal is to create exceptional digital experiences
          that are fast, visually appealing, and accessible to everyone. With
          over 7 years of experience in web development, I continue to find joy
          in crafting innovative solutions and designs.
        </p>
        <img src="/mapl.png" className="absolute mt-20"></img>
        <p className="text-[17px] ml-3 leading-relaxed text-slate-600 pl-5 pt-5 mt-15">
          Ulaanbaatar,Mongolia
        </p>
        <img src="/nogoon.png" className="absolute mt-2 ml-1.5"></img>
        <p className="text-[17px] leading-relaxed text-slate-600 pl-5 ml-3">
          Available for new projects
        </p>
      </main>
      <img src="/Actions.png" className="mt-13 object-cover w-70"></img>
      <div className=" bg-gray-200 min-h-screen mt-40 w-6xl">
        <button className="  mt-20 ml-140 text-xs mb-4 w-15 h-7 rounded-full bg-gray-100  border-slate-200  text-slate-500 hover:text-gray-300">
          About me
        </button>
        <div className="objext-cover absolute">
          <img
            src="/Pic Container.png"
            className="w-100 h-125 ml-30 mt-10"
          ></img>
        </div>
        <h2 className="mb-4 text-2xl text-slate-900 ml-190 mt-10">
          Curious about me? Here you have it:
        </h2>
        <div className="space-y-3 text-sm leading-relaxed text-slate-600 ml-190 ">
          <p>
            I'm a designer turned full stack developer, passionate about
            React.js and Node.js. I excel in blending technical and visual
            aspects to craft exceptional digital products, prioritizing user
            experience, precise design, and optimized code.
          </p>
          <p>
            Since starting my web development journey in 2015, I've embraced
            challenges and kept up with the latest tech trends. Now in my early
            thirties, seven years in, I'm building cutting-edge web apps using
            Next.js, TypeScript, Nestjs, Tailwindcss, Supabase, and more.
          </p>
          <p>
            With a progressive mindset, I enjoy the entire product development
            process, from ideation to execution. Off duty, you'll find me on
            Twitter, tracking startup journeys, or unwinding. Follow me for tech
            insights and public project updates on Twitter or GitHub.
          </p>
          <p className="mt-5 ">Finally, some quick bits about me.</p>
        </div>
        <ul className=" mt-5gap-2 text-sm text-slate-700  flex ml-190 gap-5">
          <li>*B.E. in Computer Engineering</li>
          <li>*Avid learner</li>
        </ul>
        <li className="ml-194 mt-5gap-2 text-sm text-slate-700 ">
          Full time freelancer
        </li>
        <p className="mt-5 text-slate-600 ml-190">
          One last thing, I'm available for freelance work, so feel free to
          reach out and say hello! I promise I don't bite 😉
        </p>
      </div>
      <header className=" bg-gray-100  w-6xl  h-135  ">
        <button className=" ml-140 text-xs mt-20 w-15 h-5 rounded-full bg-gray-300  border-slate-200  text-slate-500 hover:text-gray-400">
          Skills
        </button>
        <h1 className="text-xs text-slate-600 ml-115 mt-5">
          The skills, tools and technologies I am really good at:
        </h1>
        <div className=" flex gap-8 ">
          <img
            src="/Tech.png"
            className="w-22 h-24 ml-30 mt-15 object-cover"
          ></img>
          <img src="/Tech 2.png" className="w-22 h-24 mt-15 object-cover"></img>
          <img src="/react.png" className="w-22 h-24 mt-15 "></img>
          <img src="/next.png" className="w-22 h-24 mt-15 "></img>
          <img src="/node.png" className="w-22 h-24 mt-15 "></img>
          <img src="/ex.png" className="w-22 h-24 mt-15"></img>
          <img src="/nest.png" className="w-22 h-24 mt-15"></img>
          <img src="/sock.png" className="w-22 h-24 mt-15"></img>
        </div>
        <div className="flex gap-8">
          <img src="/zaan.png" className="w-22 h-24 mt-15 ml-30"></img>
          <img src="/mongol.png" className="w-22 h-24 mt-15"></img>
          <img src="/sass.png" className="w-22 h-24 mt-15"></img>
          <img src="/tail.png" className="w-23 h-24 mt-15 "></img>
          <img src="/figma.png" className="w-15 h-24 mt-15"></img>
          <img src="/cypr.png" className="w-22 h-24 mt-15"></img>
          <img src="/story.png" className="w-22 h-24 mt-15"></img>
          <img src="/gite.png" className="w-22 h-24 mt-15"></img>
        </div>
      </header>
      <div className=" bg-gray-200  w-6xl  h-210 ">
        <button className=" mt-10 ml-140 text-xs w-20 h-5 rounded-full bg-gray-300  border-slate-200  text-slate-500 hover:text-gray-400">
          Exprecience
        </button>
        <h1 className="text-xs text-slate-600 ml-115 mt-3">
          Here is a quick summary of my most recent experiences:
        </h1>
        <div className=" mt-10 ml-60 w-170 h-55 flex flex-row  gap-6 rounded-2xl px-7 py-6 shadow-sm bg-white">
          <img src="/Clip path group.png" className="h-6 w-19 "></img>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 ml-17">
              Sr. Frontend Developer
            </h3>
            <ul className="mt-3 list-disc space-y-2 text-xs text-gray-600 w-70  ml-22">
              <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
              <li>Ut pretium arcu et massa semper, id fringilla leo semper.</li>
              <li>Sed quis justo ac magna.</li>
              <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
            </ul>
          </div>
          <div className="sm:text-right text-xs tex-gray-500 whitespace-nowrap absolute ml-125 ">
            Nov 2021 - Present
          </div>
        </div>
        <div className=" mt-10 ml-60 w-170 h-55 flex flex-row  gap-6 rounded-2xl px-7 py-6 shadow-sm bg-white">
          <img src="/Clip path group.png" className="h-6 w-19 "></img>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 ml-17">
              Team Lead
            </h3>
            <ul className="mt-3 list-disc space-y-2 text-xs text-gray-600 w-70  ml-22">
              <li>Sed quis justo ac magna.</li>
              <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
              <li>Sed quis justo ac magna.</li>
              <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
            </ul>
          </div>
          <div className="sm:text-right text-xs tex-gray-500 whitespace-nowrap absolute ml-125 ">
            Jul 2017 - Oct 2021
          </div>
        </div>
        <div className=" mt-10 ml-60 w-170 h-35 flex flex-row  gap-6 rounded-2xl px-7 py-6 shadow-sm bg-white">
          <img src="/Clip path group.png" className="h-6 w-19 "></img>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 ml-17">
              Full Stack Developer
            </h3>
            <ul className="mt-3 list-disc space-y-2 text-xs text-gray-600 w-70  ml-22">
              <li>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem
                ipsum dolor sit amet, consectetur adipiscing elit.
              </li>
            </ul>
          </div>
          <div className="sm:text-right text-xs tex-gray-500 whitespace-nowrap absolute ml-125 ">
            Dec 2015 - May 2017
          </div>
        </div>
      </div>
      <div className=" bg-gray-100  w-6xl  h-480">
        <button className=" mt-15 ml-130 text-xs w-20 h-5 rounded-full bg-gray-300  border-slate-200  text-slate-500 hover:text-gray-400">
          Work
        </button>
        <h1 className="text-xs text-slate-600 ml-110 mt-3">
          Some of the noteworthy projects I have built:
        </h1>
        <div className="grid md:grid-cols-2 gap-6 bg-white rounded-2xl shadow-sm p-7 ml-40 mt-15 w-200 h-80">
          <img src="/cab.png" className="rounded-2xl object-cover"></img>
          <div className="flex  flex-col">
            <h1 className="text-lg font-semibold text-gray-900">UBCab</h1>
            <p className="text-sm text-gray-600 mt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
              nec urna ac tellus volutpat viverra. Vestibulum ante ipsum primis
              in faucibus orci luctus et ultrices posuere cubilia curae.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                React
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Next.js
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Typescript
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Nest.js
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                PostgreSQL
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Tailwindcss
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Figma
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Cypress
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Storybook
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Git
              </span>
              <div className="mt-30 absolute ">
                <img src="/Icon Button.png"></img>
              </div>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6 bg-white rounded-2xl shadow-sm ml-40 p-6 mt-6  w-200 h-80">
          <div className="flex  flex-col">
            <h1 className="text-lg font-semibold text-gray-900">Mentorhub</h1>
            <p className="text-sm text-gray-600 mt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
              nec urna ac tellus volutpat viverra. Vestibulum ante ipsum primis
              in faucibus orci luctus et ultrices posuere cubilia curae.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                React
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Next.js
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Typescript
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Nest.js
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                PostgreSQL
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Tailwindcss
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Figma
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Cypress
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Storybook
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Git
              </span>
              <div className="mt-30 absolute ">
                <img src="/Icon Button.png"></img>
              </div>
            </div>
          </div>
          <img src="/jaja.png" className="rounded-2xl object-cover"></img>
        </div>
        <div className="grid md:grid-cols-2 gap-6 bg-white rounded-2xl shadow-sm p-7 ml-40 mt-15 w-200 h-80">
          <img
            src="/haha.jpg"
            className="rounded-2xl object-cover h-70 w-80 "
          ></img>
          <div className="flex  flex-col">
            <h1 className="text-lg font-semibold text-gray-900">iToim</h1>
            <p className="text-sm text-gray-600 mt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
              nec urna ac tellus volutpat viverra. Vestibulum ante ipsum primis
              in faucibus orci luctus et ultrices posuere cubilia curae.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                React
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Next.js
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Typescript
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Nest.js
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                PostgreSQL
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Tailwindcss
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Figma
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Cypress
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Storybook
              </span>
              <span className="px-3 py-1 bg-gray-200 rounded-full text-xs ">
                Git
              </span>
              <div className="mt-30 absolute ">
                <img src="/Icon Button.png"></img>
              </div>
            </div>
          </div>
        </div>
        <button className=" mt-35 ml-135 text-[19px] w-29 h-7 rounded-full bg-gray-300  border-slate-200  text-slate-500 hover:text-gray-400">
          Get in touch
        </button>
        <h1 className="text-[18px] text-slate-600 ml-95   mt-3">
          What’s next? Feel free to reach out to me if you're looking for
        </h1>
        <h2 className="text-[18px] text-slate-600 ml-100 ">
          a developer, have a query, or simply want to connect.
        </h2>
        <div className="mt-10 space-y-4">
          <img src="/hehe.png" className="ml-110 absolute mt-2.5 "></img>
          <img src="/lolo.png" className="ml-188 absolute mt-2.5"></img>
          <p className="text-[33px]  font-medium text-black-900 ml-118 absolute ">
            tom@pinecone.mn
          </p>
          <div className="mt-10 space-y-4">
            <img src="/utas.png" className="ml-114 absolute mt-20"></img>
            <img src="/lolo.png" className="ml-186 absolute mt-20"></img>
            <p className="text-[30px]  font-medium text-black-900 ml-127 absolute mt-18">
              +976 88112233
            </p>
          </div>
        </div>
        <div className=" text-[14px] text-slate-600 ml-120 mt-60 ">
          You may also find me on these platforms!
        </div>
        <img src="/Actions.png" className="ml-115 mt-5"></img>
      </div>
      <div className="h-10 bg-gray-200 w-6xl absolute">
        <p className="text-[14px] text-slate-600 text-center mt-2 ">
          2024 | Greetings with ❤️️ from Ulaanbaatar
        </p>
      </div>
    </div>
  );
};

export default home;
