const Message = ({id, defaultValue, language, data, classMessage}) => {
    let isValue = false
    if (data[language][id]) {
        isValue = true
    }
    return (
        <div class={classMessage}>
            {isValue ? data[language][id] : defaultValue}
        </div>
    )
}

const Table = ({data, thead, isThead}) => {
    const THead = ({dataThead}) => {
        return (
            <thead>
                {dataThead.map((name) => (
                    <tr>{name}</tr>
                ))}
            </thead>
        )
    }
    return (
        <table>
            {isThead ? <THead dataThead={thead} /> : null}
            <tbody>
                {data.map((element) => (
                    <tr>
                        {element.title ? (
                            <th>{element.title}</th>
                        ) : null}
                        {element.data.map((element2) => (
                            <td>{element2.text}</td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

const CreditsList = ({data, type, Card}) => {
    const typeIsUl = type === 'ul'
    return (
        <div>
            {typeIsUl ? (
                <ul>
                    {data.map((man) => (
                        <li>
                            <Card />
                        </li>
                    ))}
                </ul>
            ) : (
                <ol>
                    {data.map((man) => (
                        <li>
                            <Card />
                        </li>
                    ))}
                </ol>
            )}
        </div>
    )
}

export { Message, Table }