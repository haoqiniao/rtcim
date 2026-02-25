

var fs = require('fs');
//const Iconv = require("iconv-lite");
//const funModel = require("./model/function");
//var ini = require('ini');
//var Info = ini.parse (fs .readFileSync ('./public/Data/DataBase.ini','utf-8'));
var db = {};

switch (Info["server_connection"].DB_TYPE) {
    case "mssql":
        var mssql = require('mssql');
        var config = {
            user: Info["server_connection"].DB_USER,
            password: Info["server_connection"].DB_PWD,
            server: Info["server_connection"].DB_SERVER,
            database: Info["server_connection"].DB_NAME,
            multipleStatements: true,
            port: Info["server_connection"].DB_PORT
        }
        // var query = function(strsql) {
        //     return new Promise(function(resolve, reject){
        //         mssql.connect(config).then(function() {
        //             var req = new mssql.Request().query(strsql).then(function(recordset) {
        //                 resolve(recordset);
        //             }).
        //             catch(function(err) {
        //                 reject(err);
        //             });
        //         }).
        //         catch(function(err) {
        //             reject(err);
        //         });
        //     })
        // };
        var query = function (sql, callBack) {
            var connection = new mssql.ConnectionPool(config, function (err) {
                if (err) {
                    console.log(err);
                    return;
                }
                var ps = new mssql.PreparedStatement(connection);
                ps.prepare(sql, function (err) {
                    if (err) {
                        console.log(err);
                        return;
                    }
                    ps.execute('', function (err, result) {
                        if (err) {
                            console.log(err);
                            return;
                        }
                        ps.unprepare(function (err) {
                            if (err) {
                                console.log(err);
                                callback(err, null);
                                mssql.close();
                                return;
                            }
                            if (result.recordset) {
                                for (var j = 0; j < result.recordset.length; j++) {
                                    var newObj = upperJSONKey(result.recordset[j]);
                                    result.recordset[j] = newObj;
                                }
                            }
                            callBack(err, result);
                            mssql.close();
                        });
                    });
                });
            })

        };
        break;
    case "mysql":
        var mysql = require('mysql2');
        var config = {
            host: Info["server_connection"].DB_SERVER,
            user: Info["server_connection"].DB_USER,
            password: Info["server_connection"].DB_PWD,
            database: Info["server_connection"].DB_NAME,
            port: Info["server_connection"].DB_PORT,
            charset: 'utf8mb4',
            // 连接池配置（推荐生产环境使用）
            connectionLimit: 10,
            waitForConnections: true,
            queueLimit: 0
        };
        var pool = mysql.createPool(config);
        var query = function (sql, params, callback) {
            if (typeof params === 'function') {
                callback = params;
                params = [];
            }
            pool.getConnection((err, conn) => {
                if (err) {
                    return callback(err, null, null); // 连接失败直接回调
                }
                conn.query(sql, params, (sqlErr, result, fields) => {
                    conn.release(); // 释放连接回池（必须执行）
                    //console.log(JSON.stringify(result));
                    //var results=new Array();
                    //var newObj = upperJSONKey(result);
                    if (result) {
                        for (var j = 0; j < result.length; j++) {
                            var newObj = upperJSONKey(result[j]);
                            result[j] = newObj;
                        }
                        var resultlen=result.length;
                    }
                    else var resultlen=0;
                    var data={recordset: result,
                        output: {},
                        rowsAffected: [ resultlen ],
                        returnValue: 0 };
                    //console.log(JSON.stringify(data));
                    callback(sqlErr, data, fields); // 执行结果回调
                });
            });
        };
        break;
    default:
        var dmdb = require('oracledb');
        var config = {
            user:Info["server_connection"].DB_USER,　　//用户名
            password:Info["server_connection"].DB_PWD,　　//密码  //IP:数据库IP地址，PORT:数据库端口，SCHEMA:数据库名称
            connectString : Info["server_connection"].DB_SERVER+":"+Info["server_connection"].DB_PORT
        };
        var query = function(sql,callback){
            dmdb.getConnection(
                config,
                function (err, connection)
                {
                    if (err)
                    {
                        console.error(err.message);
                        return;
                    }/*else{
                console.log("连接成功");
            }*/
                    connection.execute(sql, [], function (err, result)
                    {
                        if (err)
                        {
                            console.error(err.message);
                            //doRelease(connection);
                            return;
                        }
                        //console.log(result);
                        if(result.hasOwnProperty("rowsAffected")){
                            connection.commit();
                            callback(err, result);
                            return;
                        }
                        for(var j=0;j<result.metaData.length;j++){
                            result.metaData[j].name=result.metaData[j].name.toLowerCase();
                        }

                        result.rows=result.rows.map((v)=>
                        {
                            return result.metaData.reduce((p, key, i)=>
                            {
                                p[key.name] = v[i];
                                return p;
                            }, {})
                        });

                        var data={recordset: result.rows,
                            output: {},
                            rowsAffected: [ result.rows.length ],
                            returnValue: 0 };

                        //console.log(result.metaData);
                        callback(err, data);
                        //doRelease(connection);
                    });
                }
            );
        }
        break;
}

function upperJSONKey(jsonObj){
    for (var key in jsonObj){
        //console.log(jsonObj[key]);
        jsonObj[key.toLowerCase()] = jsonObj[key];
        //delete(jsonObj[key]);
    }
    return jsonObj;
}

// function doRelease(connection) {
//     connection.close(
//         function(err) {
//             if (err)
//                 console.error(err.message);
//         });
// }
function doRelease(connection) {
    connection.release(
        function(err) {
            if (err) {console.error(err.message);}
        }
    );
}
exports.query = query;