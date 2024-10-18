import img from '@/assets/img/index_img.jpg';
import styles from './index.less';

const HomePage: React.FC = () => {
    return (
        <div className={styles.container}>
            <h1>你好，欢迎来到舟谱总部运营中心！</h1>
            <img src={img}></img>
        </div>
    );

    // const singerApp = useRef<any>();
    // const containerRef = useRef();

    // useEffect(() => {
    //     singerApp.current = loadMicroApp({
    //         name: 'singer-pc',
    //         container: containerRef.current!!,
    //         entry: 'http://localhost:8001/singer-pc/',
    //         props: {
    //           type: 'POC',
    //           route: 'BusinessAnalysisReport',
    //       },
    //     });
    // }, []);
    // return (
    //     <div className={styles.container}>
    //         <div ref={containerRef}></div>

    //         <Button
    //             onClick={() => {
    //               singerApp.current?.update({
    //                     type: 'POC',
    //                     route: 'CustomizedReport',
    //                 });
    //             }}
    //         >
    //             子应用更新2
    //         </Button>
    //     </div>
    // );
};

export default HomePage;
