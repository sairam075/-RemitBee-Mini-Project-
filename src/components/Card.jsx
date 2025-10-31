import { HiOutlineMail } from "react-icons/hi";
import { TbLocation } from "react-icons/tb";
import { MdOutlinePhone } from "react-icons/md";
import { FiChrome } from "react-icons/fi";
import { BsBuildings } from "react-icons/bs";
import { FiUser } from "react-icons/fi";
import { Changa_One } from "next/font/google";

const changaFont = Changa_One({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Card({ user }) {
  const fullAddress = `${user.address.suite}, ${user.address.street}, ${user.address.city}, ${user.address.zipcode}`;

  const infoList = [
    { icon: HiOutlineMail, label: user.email },
    { icon: TbLocation, label: fullAddress },
    { icon: MdOutlinePhone, label: user.phone },
    { icon: FiChrome, label: user.website },
    { icon: BsBuildings, label: user.company.name },
  ];

  return (
    <div className="flex flex-col border-2 border-neutral-200 rounded-xl shadow-sm w-full max-w-sm bg-white hover:shadow-md transition-shadow duration-200">
      <div className="p-4 border-b-3 border-neutral-100">
        <h1 className={`${changaFont.className} text-3xl text-gray-700`}>{user.name}</h1>
        <p className="flex items-center gap-1 mt-1 text-sm text-neutral-500"><FiUser />{user.username}</p>
      </div>

      <div className="p-4 flex flex-col gap-5 text-sm text-gray-700">
        {infoList.map((item, index) => (
          <p key={index} className="flex items-center gap-3">
            <item.icon className="text-neutral-500" size={20} />
            {item.label}
          </p>
        ))}
      </div>
    </div>
  );
}