import { Loading } from "notiflix/build/notiflix-loading-aio";
const loader = {
    start: () => Loading.standard(),
    stop: () => Loading.remove()
};

export default loader;