<?php


/**
 * 数据库 MySQL类
 * @author  jincun
 * @date    20141021
 */


class DBMYSQL extends DBAbstract
{
	private  $DEFAULT_DB_PORT = "3306" ;
	private $conn ;
	public function __construct($dbServer = "",$dbName = "",$dbUser = "",$dbPwd = "",$dbPath = "",$dbPort = "")
	{
		//如果是默认端口，不要加，有的电脑上加上去就连不了
		if (($dbPort != "") && ($dbPort != $this -> DEFAULT_DB_PORT))
			$dbServer  = $dbServer . ":" . $dbPort ;
		
		$this -> DB_SERVER = $dbServer ;
		$this -> DB_NAME = $dbName ;
		$this -> DB_USER = $dbUser ;
		$this -> DB_PWD = $dbPwd ;
		$this -> DB_PATH = $dbPath ;

		$this -> PARAM_SP = ":" ;
		$this -> SQL_SP = "delimiter $$" ;
	}

	// 0 连接错误 1 success 2 连接成功(数据库不存在)
	public function testConn()
	{
		error_reporting(0);

		$result = 0 ;
		

		
		if (! function_exists('mysqli_connect'))
		{
			recordLog("mysqli_connect function not exists");
			return -1 ;
		}
		
		$conn = new mysqli($this -> DB_SERVER,$this -> DB_USER,$this -> DB_PWD);

		if($conn->connect_error)
		{
			$result = 0 ;
		}
		else
		{
			$result = $conn->select_db($this -> DB_NAME);
			if(!$result)
				$result = 2 ;
			else
				$result = 1 ;
		}
		error_reporting(1);

		return $result ;
	}
	
	/**
	 * 打开连接
	 */
	function openConnect(){
		
		if(is_null($this->conn))
			$this->conn = new mysqli($this -> DB_SERVER,$this -> DB_USER,$this ->DB_PWD);
//			if ($this->conn->connect_error) {
//    die("连接失败: " . $this->conn->connect_error);
//}
	}
	
	/**
	 * 关闭连接
	 */
	function closeConnect(){
		
		//20160111 每次Execute都close，先不需要
		//mysql_close($this->conn);
		
	}
	
	//$sqls
	//$param
	//$returnType 		0 execute  1 datatable
	//$cmdType  		0 sql  1 proc
	function execute($sqls,$params = array(),$returnType = 0,$cmdType = 0)
	{
		global $os ;
	
		if (! is_array($sqls) )
			$sqls = array($sqls) ;
	
		$result = 1 ;
//		echo var_dump($sqls);
//		echo $cmdType;
		//20160122
		$this->openConnect();
		
		$this->conn->select_db($this -> DB_NAME);
		//mysql_query("SET NAMES 'utf8'");
	
		//启动事务
		$this->conn->autocommit(false);
		foreach($sqls as $sql)
		{
			//20150528 windows/linux antserver 的数据库编码不一样
//			if ($os == "windows")
//				$sql = iconv_str($sql,"UTF-8","GBK");
			
			$sql = $this -> formatSQL($sql);
			$stid = $this->conn->query($sql); 
			if (! $stid){
				$result = 0 ;
				$this->closeConnect();
				return $result ;
			}
		}
		//提交事务
		$this->conn->commit();;
	
 
		if ($returnType == 0)
		{
			//2015-11-12 execute return 1/0
			return ($stid?1:0);
		}
		else
		{
			//echo $cmdType."|".$stid->num_rows;
				$result = array();
			if (($cmdType==1)||($stid->num_rows > 0)) {
				while($row = $stid->fetch_array())
				{
					$row = array_change_key_case($row) ;
		
					//20150528 windows/linux antserver 的数据库编码不一样
	//				if ($os == "windows")
	//					$row = iconv_array($row,'GBK','UTF-8');
		
		
					$result[] = $row;

				}
				//echo $row;
			}
		}
	
		$this->closeConnect();
		return $result ;
	}
	
	function executeMsg($sqls,$params = array(),$returnType = 0,$cmdType = 0)
	{
		global $os ;
	
		if (! is_array($sqls) )
			$sqls = array($sqls) ;
	
		$result = 1 ;
//		echo var_dump($sqls);
//		echo $cmdType;
		//20160122
		$this->openConnect();
		
		$this->conn->select_db($this -> DB_NAME);
		//mysql_query("SET NAMES 'utf8'");
	
		//启动事务
		$this->conn->autocommit(false);
		foreach($sqls as $sql)
		{
			//20150528 windows/linux antserver 的数据库编码不一样
//			if ($os == "windows")
//				$sql = iconv_str($sql,"UTF-8","GBK");
			
			$sql = $this -> formatSQL($sql);
			$stid = $this->conn->query($sql); 
			if (! $stid){
				$result = 0 ;
				$this->closeConnect();
				return $result ;
			}
		}
		//提交事务
		$this->conn->commit();;
	
 
//		if ($returnType == 0)
//		{
//			//2015-11-12 execute return 1/0
//			return ($stid?1:0);
//		}
//		else
//		{
			//echo $cmdType."|".$stid->num_rows;
				$result = array();
			if ($stid->num_rows > 0) {
				while($row = $stid->fetch_array())
				{
					foreach($row as $k=>$v){
						//if(is_object($row[$k])){ 
						//$dateoutput = (array)$row[$k];
						if($k=="To_Date"){
							$spacePos = strpos($row[$k], " "); // 找到第一个空格的索引（第10位，索引从0开始）
							if ($spacePos !== false) {
								$row[$k] = substr($row[$k], 0, $spacePos); // 从0开始，截取到空格前
								//echo $datePart; // 输出：2026-02-01（空格前面的内容）
							}
							 //$row[$k]=date("Y/n/j",$row[$k]);
						}
						elseif($k=="To_Time"){
							$spacePos = strpos($row[$k], " "); // 找到第一个空格的索引（第10位，索引从0开始）
							if ($spacePos !== false) {
								$row[$k] = substr($row[$k], $spacePos); // 从0开始，截取到空格前
								//echo $datePart; // 输出：2026-02-01（空格前面的内容）
							}
							 //$row[$k]=date("G:i:s",$row[$k]);
						}
						//}
					}
					$row = array_change_key_case($row) ;
		
					//20150528 windows/linux antserver 的数据库编码不一样
	//				if ($os == "windows")
	//					$row = iconv_array($row,'GBK','UTF-8');
		
		
					$result[] = $row;

				}
//				echo var_dump($result);
//				exit();
			}
//		}
	
		$this->closeConnect();
		return $result ;
	}

	
	public function hasTable($table)
	{
		$sql = " select count(*) from " . $table ;
		error_reporting(0);
		
		$this->openConnect();
		
		$this->conn->select_db($this -> DB_NAME);
		$result =$this->conn->query($sql);
		
		$this->closeConnect();
		
		error_reporting(1);
		return $result ;
	}
	

	public function createDataBase()
	{
		$sql = " create database " . $this -> DB_NAME ;
		$this -> execute(array($sql));
	}




	public function page($sql,$pageIndex,$pageSize)
	{
		$row = $this -> getPageRow($pageIndex,$pageSize);

		//2014-11-24 jc  limit start length
		$sql = $sql . " LIMIT " . $row["begin"] . "," . $pageSize ;  // limit start length

		return $this -> execute($sql,array(),1,1);
	}

	function formatSQL($sql)
	{
		//反斜杠(\)为何离奇消失
		$sql = str_replace("\\","\\\\",$sql);
		return $sql ;
	}

	function formatValue($value,$type = "string")
	{
		switch($type)
		{
			default:
				return "'" . $value . "'" ;
		}
	}

}
?>