const LeftSidebar = () => {
  return (
    <div className=" w-[60px]  bg-white border-r border-[#ddd] flex-col items-center pt-[20px] hidden  md:flex ">
      <svg
        height="100"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[40px] h-[40px] mb-[20px] cursor-pointer "
      >
        <circle cx="50" cy="50" r="48" fill="#0077cc" />

        <path
          d="M 20 40 A 30 30 0 0 1 80 40"
          stroke="#004a99"
          strokeWidth="4"
          fill="none"
        />
        <path
          d="M 25 60 A 25 25 0 0 0 75 60"
          stroke="#005cab"
          strokeWidth="4"
          fill="none"
        />
        <path
          d="M 15 50 A 35 35 0 0 1 85 50"
          stroke="#003366"
          strokeWidth="4"
          fill="none"
        />

        <text
          x="50%"
          y="57%"
          fontFamily="Arial, sans-serif"
          fontWeight="bold"
          fontSize="50"
          fill="#003366"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          A
        </text>
      </svg>

      <div className="flex hover:bg-[#e6e1db]  flex-col justify-center items-center cursor-pointer mt-[7px] w-[60px]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 128 128"
          className="w-[40px] h-[40px] "
        >
          <path d="M15,109.8l48,17c0,0,0,0,0,0c0.1,0,0.2,0.1,0.3,0.1c0.2,0.1,0.5,0.1,0.7,0.1c0.2,0,0.3,0,0.5,0c0,0,0,0,0,0c0,0,0,0,0.1,0 c0.1,0,0.3-0.1,0.4-0.1c0,0,0,0,0,0l48-17c1.2-0.4,2-1.6,2-2.8V73.4l10-3.5c0.8-0.3,1.5-1,1.8-1.8s0.2-1.8-0.3-2.6l-12-20 c0,0-0.1-0.1-0.1-0.1c0-0.1-0.1-0.1-0.1-0.2c0,0,0,0,0,0c0-0.1-0.1-0.1-0.1-0.2c0,0,0,0,0-0.1c-0.1-0.1-0.1-0.1-0.2-0.2 c0,0-0.1-0.1-0.1-0.1c0,0-0.1-0.1-0.1-0.1c0,0-0.1,0-0.1,0c0,0-0.1-0.1-0.1-0.1c-0.1-0.1-0.2-0.1-0.3-0.1c-0.1,0-0.1-0.1-0.2-0.1 c0,0,0,0,0,0c0,0,0,0,0,0l-48-17c0,0,0,0-0.1,0c0,0-0.1,0-0.1,0c0,0-0.1,0-0.1,0c-0.1,0-0.1,0-0.2,0c0,0,0,0,0,0c0,0,0,0,0,0 c-0.1,0-0.1,0-0.2,0c-0.1,0-0.1,0-0.2,0c-0.1,0-0.2,0-0.4,0c-0.1,0-0.1,0-0.2,0c-0.2,0-0.4,0.1-0.5,0.1l-48,17 c-0.2,0.1-0.3,0.1-0.5,0.2c0,0-0.1,0.1-0.1,0.1c-0.1,0.1-0.2,0.1-0.3,0.2c0,0-0.1,0.1-0.1,0.1c-0.1,0.1-0.2,0.1-0.2,0.2 c0,0-0.1,0.1-0.1,0.1c-0.1,0.1-0.1,0.2-0.2,0.2c0,0,0,0.1-0.1,0.1l-12,20c-0.7,1.1-0.6,2.5,0.2,3.4C2.3,69.6,3.1,70,4,70 c0.3,0,0.7-0.1,1-0.2l8-2.8v40C13,108.3,13.8,109.4,15,109.8z M119.5,65.4l-42.2,15l-8.9-14.8l42.2-15L119.5,65.4z M67,34.2L103,47 L67,59.8V34.2z M67,74.8l6.4,10.7C74,86.5,75,87,76,87c0.3,0,0.7-0.1,1-0.2l32-11.3v29.4l-42,14.9V74.8z M19,51.2l42,14.9v53.6 l-42-14.9V51.2z"></path>
        </svg>
        <p className="text-[#94959b]">Chats</p>
      </div>

      <div className="flex hover:bg-[#e6e1db]  flex-col justify-center items-center cursor-pointer mt-[7px] w-[60px]">
        <img
          width="50"
          height="50"
          src="https://img.icons8.com/ios/50/user-male-circle--v1.png"
          alt="user-male-circle--v1"
          className="w-[40px] h-[40px] mt-2"
        />
        <p className="text-[#94959b] text-[14px]">Account</p>
      </div>
    </div>
  );
};

export default LeftSidebar;
