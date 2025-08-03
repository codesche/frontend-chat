const MessageItem = ({ sender, message }) => {
    return (
        <div className="mb-2">
            <span className="font-semibold text-blue-600">{sender}:</span> {message}
        </div>
    );
};

export default MessageItem;