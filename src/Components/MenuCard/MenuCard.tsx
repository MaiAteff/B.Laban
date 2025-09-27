interface MenuCardProps {
    image: string;
    title: string;
    price: number;
}

const MenuCard: React.FC<MenuCardProps> = ({ image, title, price }) => {
    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300 w-full">
            <img src={image} alt={title} className="w-full h-56 object-cover" />
            <div className="p-4 flex flex-col justify-between h-[120px]">
                <div>
                    <h3 className="text-xl font-bold text-[#003A6D]">{title}</h3>
                    <span className="text-lg font-bold text-[#0074D9]">EGP {price}</span>
                </div>
            </div>
        </div>
    );
};

export default MenuCard;
