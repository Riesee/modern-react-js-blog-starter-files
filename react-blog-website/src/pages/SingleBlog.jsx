import { useLoaderData } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { FaClock } from "react-icons/fa6";
import SideBar from './../components/SideBar';

const SingleBlog = () => {
  const data = useLoaderData();
  const {
    title,
    image,
    category,
    author,
    published_date,
    reading_time,
    content,
  } = data[0];
  return (
    <div>
      <div className="py-40 bg-black text-white text-center px-4">
        <h2 className="text-5xl lg:text-7xl leading-snug font-bold mb-5">
          Single Blog Page
        </h2>
      </div>

      {/* Blog Details */}
      <div className="max-w-7xl mx-auto my-12 flex flex-col md:flex-row gap-12">
        <div className="lg:w-3/4 mx-auto">
          <div>
            <img src={image} alt="" className="w-full mx-auto rounded" />
          </div>
          <h2 className="text-3xl mt-8 font-bold mb-4 text-blue-500 cursor-pointer">
            {title}
          </h2>
          <p className="mb-3 text-gray-600 flex items-center">
            <FaUser className="inline-flex items-center mr-2" /> {author} |{" "}
            {published_date}
          </p>
          <p className="mb-3 text-gray-600 flex items-center">
            <FaClock className="inline-flex items-center mr-2" />
            {reading_time}
          </p>
          <p className="text-base text-gray-500 mb-6">{content}</p>
          <div className="text-base text-gray-500 mb-6">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Voluptatem, assumenda modi earum error harum nesciunt debitis,
              veritatis sapiente quas officiis adipisci nobis neque, consectetur
              ratione dolore saepe quibusdam minima esse!
            </p>
            <br />
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto est
              fuga commodi reiciendis error! Qui aut voluptas dolore, error
              nulla, tempore, ratione illo eveniet accusantium repudiandae
              iusto. Veritatis, nemo ducimus?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet
              autem officiis totam distinctio quae possimus beatae, iste tempore
              praesentium tempora in eligendi! Alias quisquam explicabo maiores
              nobis est distinctio odio.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Voluptatem, assumenda modi earum error harum nesciunt debitis,
              veritatis sapiente quas officiis adipisci nobis neque, consectetur
              ratione dolore saepe quibusdam minima esse!
            </p>
            <br />
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto est
              fuga commodi reiciendis error! Qui aut voluptas dolore, error
              nulla, tempore, ratione illo eveniet accusantium repudiandae
              iusto. Veritatis, nemo ducimus?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet
              autem officiis totam distinctio quae possimus beatae, iste tempore
              praesentium tempora in eligendi! Alias quisquam explicabo maiores
              nobis est distinctio odio.
            </p>
            <br />
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto est
              fuga commodi reiciendis error! Qui aut voluptas dolore, error
              nulla, tempore, ratione illo eveniet accusantium repudiandae
              iusto. Veritatis, nemo ducimus?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet
              autem officiis totam distinctio quae possimus beatae, iste tempore
              praesentium tempora in eligendi! Alias quisquam explicabo maiores
              nobis est distinctio odio.
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Voluptatem, assumenda modi earum error harum nesciunt debitis,
              veritatis sapiente quas officiis adipisci nobis neque, consectetur
              ratione dolore saepe quibusdam minima esse!
            </p>
            <br />
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto est
              fuga commodi reiciendis error! Qui aut voluptas dolore, error
              nulla, tempore, ratione illo eveniet accusantium repudiandae
              iusto. Veritatis, nemo ducimus?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet
              autem officiis totam distinctio quae possimus beatae, iste tempore
              praesentium tempora in eligendi! Alias quisquam explicabo maiores
              nobis est distinctio odio.
            </p>
          </div>
        </div>

        <div className="lg:w-1/2">
            <SideBar />
        </div>
      </div>
    </div>
  );
};

export default SingleBlog;
