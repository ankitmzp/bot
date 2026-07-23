function Sidebar() {

    const chats = [

        "React Interview",

        "JWT Authentication",

        "Frontend Viva",

        "Gemini API",

        "Portfolio Project",

        "ASP.NET Core"

    ];

    return (

        <aside className="sidebar">

            <button className="new-chat-btn">

                + New Chat

            </button>

            <div className="chat-history">

                {chats.map((chat,index)=>(

                    <div
                        className="history-item"
                        key={index}
                    >

                        {chat}

                    </div>

                ))}

            </div>

        </aside>

    );

}

export default Sidebar;