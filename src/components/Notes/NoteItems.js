import { MdRemoveRedEye } from "react-icons/md";
import Tooltip from "@mui/material/Tooltip";
import { IconButton } from "@mui/material";
import { truncateText } from "../../utils/truncateText";
import { Link } from "react-router-dom";
import "react-quill/dist/quill.snow.css";
import moment from "moment";

const NoteItems = ({ parsedContent, id, createdAt }) => {
  const formattedDate = moment(createdAt).format("D MMMM YYYY");

  return (
    <div className="relative overflow-hidden rounded-lg min-h-96 max-h-96 
      bg-white/10 backdrop-blur-md shadow-lg shadow-white/20
      sm:px-5 px-2 py-5 transition-transform hover:scale-105">
      
      <p
        className="text-white font-customWeight ql-editor"
        dangerouslySetInnerHTML={{ __html: truncateText(parsedContent) }}
      ></p>

      <div className="flex justify-between items-center absolute bottom-5 left-0 w-full sm:px-5 px-2 text-white/70">
        <span className="text-sm">{formattedDate}</span>
        <Link to={`/notes/${id}`}>
          <Tooltip title="View Note">
            <IconButton>
              <MdRemoveRedEye className="text-white/80" />
            </IconButton>
          </Tooltip>
        </Link>
      </div>
    </div>
  );
};

export default NoteItems;
