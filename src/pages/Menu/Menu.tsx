import image from "../../assets/images/bom.jpg"
import boba from "../../assets/images/boba.jpg"
import DCB from "../../assets/images/DubaiChocoBurger.jpg"
import KML from "../../assets/images/KML.jpg"
import MK from "../../assets/images/MK.jpg"
import rbo from "../../assets/images/rbo.jpg"
import qas from "../../assets/images/cash.jpg"
import oma from "../../assets/images/oma.jpg"
import MenuCard from "../../Components/MenuCard/MenuCard";
import {useTranslation} from "react-i18next"

interface MenuCardProps {
    image: string;
    title: string;
    price: number;
}

const menuItems:MenuCardProps[] = [{ "image": image, "title": "Cheese Bomb", "price": 115.00 }, { "image": MK, "title": "Mini Kabsa", "price": 90.00 }
    , { "image": qas, "title": "Creamy qashtota", "price": 70.00 }, { "image": KML, "title": "Koshari Mango Large", "price": 85.00 }
    , { "image": boba, "title": "Boba Cheese Buzz", "price": 135.00 }, { "image": rbo, "title": "Rice Pudding with Nutella", "price": 70.00 }
    , { "image": DCB, "title": "Dubai Choco Burger", "price": 145.00 }, { "image": oma, "title": "Om Ali", "price": 50.00 }
]


const Menu: React.FC = () => {
    const {t} = useTranslation();
    return (
        <section className="bg-[#F3F3F3] py-16 px-10 lg:px-20">
            <h2 className="text-3xl font-bold text-center text-[#003A6D] mb-10">
                {t("menu")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
                {menuItems.map((item, index) => (
                    <MenuCard key={index} {...item} />
                ))}
            </div>
        </section>
    )
};

export default Menu;
